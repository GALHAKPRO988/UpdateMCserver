import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);
const userAgent =
  "GALHAKPRO988/UpdateMCserver/1.0.0 (https://github.com/GALHAKPRO988/UpdateMCserver)";
const platforms = new Set(["PAPER", "VELOCITY", "WATERFALL"]);
let nextModrinthSlot = 0;
const staticFiles = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]]
]);

function sendJson(response, status, value) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(value));
}

async function proxy(response, upstreamUrl) {
  if (upstreamUrl.startsWith("https://api.modrinth.com/")) {
    const now = Date.now();
    const slot = Math.max(now, nextModrinthSlot);
    nextModrinthSlot = slot + 250;
    if (slot > now) {
      await new Promise((resolve) => setTimeout(resolve, slot - now));
    }
  }
  const upstream = await fetch(upstreamUrl, {
    headers: {
      Accept: "application/json",
      "User-Agent": userAgent
    },
    signal: AbortSignal.timeout(15000)
  });
  const body = await upstream.text();
  response.writeHead(upstream.status, {
    "Content-Type":
      upstream.headers.get("content-type") || "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(body);
}

function requiredQuery(url, key, maxLength = 120) {
  const value = url.searchParams.get(key)?.trim();
  if (!value || value.length > maxLength) {
    throw new Error(`El parámetro "${key}" no es válido.`);
  }
  return value;
}

async function handleApi(requestUrl, response) {
  const url = new URL(requestUrl, "http://localhost");
  let upstream;

  if (url.pathname === "/api/modrinth/game-versions") {
    upstream = "https://api.modrinth.com/v2/tag/game_version";
  } else if (url.pathname === "/api/modrinth/search") {
    const query = requiredQuery(url, "query");
    const params = new URLSearchParams({
      query,
      facets: JSON.stringify([["project_type:plugin"]]),
      limit: "10"
    });
    upstream = `https://api.modrinth.com/v2/search?${params}`;
  } else {
    const modrinthMatch = url.pathname.match(
      /^\/api\/modrinth\/projects\/([A-Za-z0-9]{8})\/versions$/
    );
    const hangarSearch = url.pathname === "/api/hangar/search";
    const hangarVersions = url.pathname.match(
      /^\/api\/hangar\/projects\/([^/]+)\/([^/]+)\/versions$/
    );
    if (modrinthMatch) {
      const version = requiredQuery(url, "gameVersion");
      const loader = requiredQuery(url, "loader", 30);
      const params = new URLSearchParams({
        game_versions: JSON.stringify([version]),
        loaders: JSON.stringify([loader])
      });
      upstream = `https://api.modrinth.com/v2/project/${modrinthMatch[1]}/version?${params}`;
    } else if (hangarSearch) {
      const query = requiredQuery(url, "query");
      const params = new URLSearchParams({ query, limit: "10" });
      upstream = `https://hangar.papermc.io/api/v1/projects?${params}`;
    } else if (hangarVersions) {
      const namespace = decodeURIComponent(hangarVersions[1]);
      const slug = decodeURIComponent(hangarVersions[2]);
      const platform = requiredQuery(url, "platform", 20);
      if (
        !/^[A-Za-z0-9._-]{1,64}$/.test(namespace) ||
        !/^[A-Za-z0-9._-]{1,64}$/.test(slug) ||
        namespace === "." ||
        namespace === ".." ||
        slug === "." ||
        slug === ".." ||
        !platforms.has(platform)
      ) {
        sendJson(response, 400, { error: "La ruta o plataforma de Hangar no es válida." });
        return;
      }
      const params = new URLSearchParams({ platform, limit: "25" });
      upstream = `https://hangar.papermc.io/api/v1/projects/${encodeURIComponent(namespace)}/${encodeURIComponent(slug)}/versions?${params}`;
    } else {
      sendJson(response, 404, { error: "Ruta API no encontrada." });
      return;
    }
  }

  try {
    await proxy(response, upstream);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido al consultar la API.";
    sendJson(response, 502, { error: `No se pudo consultar el servicio externo: ${message}` });
  }
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET") {
    response.writeHead(405, { Allow: "GET" });
    response.end("Método no permitido.");
    return;
  }

  const requestUrl = new URL(request.url || "/", "http://localhost");
  if (requestUrl.pathname.startsWith("/api/")) {
    try {
      await handleApi(request.url || "/", response);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Parámetros de consulta no válidos.";
      sendJson(response, 400, { error: message });
    }
    return;
  }

  const file = staticFiles.get(requestUrl.pathname);
  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("No encontrado.");
    return;
  }

  try {
    const body = await readFile(path.join(root, file[0]));
    response.writeHead(200, {
      "Content-Type": file[1],
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy":
        "default-src 'self'; connect-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'"
    });
    response.end(body);
  } catch {
    sendJson(response, 500, { error: "No se pudo leer un archivo de la aplicación." });
  }
});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  server.listen(port, "0.0.0.0", () => {
    console.log(`UpdateMCserver disponible en http://localhost:${port}`);
  });
}

export { server };
