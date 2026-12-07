import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);
const userAgent =
  "GALHAKPRO988/UpdateMCserver/1.0.0 (https://github.com/GALHAKPRO988/UpdateMCserver)";
const platforms = new Set(["PAPER", "VELOCITY", "WATERFALL"]);
const downloadHosts = {
  modrinth: "cdn.modrinth.com",
  hangar: "hangarcdn.papermc.io"
};
const maxDownloadItems = 200;
const maxFileBytes = 50 * 1024 * 1024;
const maxArchiveBytes = 500 * 1024 * 1024;
const maxDownloadRequestBytes = 256 * 1024;
const hashLengths = { sha1: 40, sha256: 64, sha512: 128 };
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

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function readJsonBody(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > maxDownloadRequestBytes) {
      throw httpError(413, "The download request is too large.");
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw httpError(400, "The download request must contain valid JSON.");
  }
}

function safeText(value, maxLength) {
  return String(value || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function allowedDownloadUrl(value, source) {
  if (!Object.hasOwn(downloadHosts, source)) return null;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === downloadHosts[source] &&
      !url.port &&
      !url.username &&
      !url.password &&
      /\.jar$/i.test(url.pathname)
    )
      ? url
      : null;
  } catch {
    return null;
  }
}

function validateDownloadRequest(payload) {
  if (
    !payload ||
    !Array.isArray(payload.items) ||
    !Array.isArray(payload.missing) ||
    payload.items.length + payload.missing.length > maxDownloadItems
  ) {
    throw httpError(400, "The download request contains an invalid item list.");
  }

  const items = payload.items.map((item) => {
    const source = item?.source;
    const url = allowedDownloadUrl(item?.url, source);
    const fileName = safeText(item?.fileName, 200);
    const plugin = safeText(item?.plugin, 200);
    if (!plugin || !url || !/\.jar$/i.test(fileName)) {
      throw httpError(400, "A JAR download entry is invalid.");
    }
    let integrity;
    if (item.integrity !== undefined) {
      const algorithm = item.integrity?.algorithm;
      const digest = safeText(item.integrity?.value, 128).toLowerCase();
      if (
        !Object.hasOwn(hashLengths, algorithm) ||
        digest.length !== hashLengths[algorithm] ||
        !/^[a-f0-9]+$/.test(digest)
      ) {
        throw httpError(400, "A JAR integrity value is invalid.");
      }
      integrity = { algorithm, value: digest };
    }
    return {
      plugin,
      source,
      version: safeText(item?.version, 100),
      fileName: path.posix.basename(fileName.replace(/\\/g, "/")),
      ...(integrity ? { integrity } : {}),
      url
    };
  });
  const missing = payload.missing.map((entry) => {
    const plugin = safeText(entry?.plugin, 200);
    const reason = safeText(entry?.reason, 500);
    if (!plugin || !reason) {
      throw httpError(400, "A missing-plugin report entry is invalid.");
    }
    return { plugin, reason };
  });
  const minecraftVersion = safeText(payload.minecraftVersion, 40);
  const platform = safeText(payload.platform, 20);
  if (!minecraftVersion || !platforms.has(platform)) {
    throw httpError(400, "The target Minecraft version or platform is invalid.");
  }
  return {
    items,
    missing,
    minecraftVersion,
    platform,
    locale: payload.locale === "es" ? "es" : "en"
  };
}

async function fetchJar(item) {
  let url = item.url;
  for (let redirects = 0; redirects <= 3; redirects += 1) {
    const response = await fetch(url, {
      headers: {
        Accept: "application/java-archive, application/octet-stream",
        "User-Agent": userAgent
      },
      redirect: "manual",
      signal: AbortSignal.timeout(60000)
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      await response.body?.cancel();
      const redirectedUrl = location ? new URL(location, url) : null;
      if (redirects === 3 || !redirectedUrl || !allowedDownloadUrl(redirectedUrl.href, item.source)) {
        throw new Error("The download redirected to an untrusted URL.");
      }
      url = redirectedUrl;
      continue;
    }
    if (response.status !== 200) {
      await response.body?.cancel();
      throw new Error(`The file server returned HTTP ${response.status}.`);
    }
    const contentLength = Number(response.headers.get("content-length"));
    if (Number.isFinite(contentLength) && contentLength > maxFileBytes) {
      await response.body?.cancel();
      throw new Error("The JAR exceeds the 50 MiB per-file limit.");
    }
    if (!response.body) {
      throw new Error("The file server returned an empty response.");
    }
    const chunks = [];
    let size = 0;
    for await (const chunk of response.body) {
      size += chunk.length;
      if (size > maxFileBytes) {
        throw new Error("The JAR exceeds the 50 MiB per-file limit.");
      }
      chunks.push(Buffer.from(chunk));
    }
    if (!size) {
      throw new Error("The downloaded file is empty.");
    }
    const data = Buffer.concat(chunks, size);
    if (
      item.integrity &&
      createHash(item.integrity.algorithm).update(data).digest("hex") !== item.integrity.value
    ) {
      throw new Error("The downloaded file failed its checksum verification.");
    }
    return data;
  }
  throw new Error("The file server redirected too many times.");
}

const crcTable = new Uint32Array(256);
for (let index = 0; index < crcTable.length; index += 1) {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  crcTable[index] = value >>> 0;
}

function crc32(buffer) {
  let checksum = 0xffffffff;
  for (const byte of buffer) {
    checksum = crcTable[(checksum ^ byte) & 0xff] ^ (checksum >>> 8);
  }
  return (checksum ^ 0xffffffff) >>> 0;
}

function zipDateTime(date = new Date()) {
  const time =
    (date.getHours() << 11) |
    (date.getMinutes() << 5) |
    Math.floor(date.getSeconds() / 2);
  const day =
    ((Math.max(1980, date.getFullYear()) - 1980) << 9) |
    ((date.getMonth() + 1) << 5) |
    date.getDate();
  return { time, day };
}

function zipEntryHeaders(name, data, offset, dateTime) {
  const fileName = Buffer.from(name, "utf8");
  const checksum = crc32(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6);
  local.writeUInt16LE(0, 8);
  local.writeUInt16LE(dateTime.time, 10);
  local.writeUInt16LE(dateTime.day, 12);
  local.writeUInt32LE(checksum, 14);
  local.writeUInt32LE(data.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(fileName.length, 26);
  local.writeUInt16LE(0, 28);

  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(20, 4);
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(0, 10);
  central.writeUInt16LE(dateTime.time, 12);
  central.writeUInt16LE(dateTime.day, 14);
  central.writeUInt32LE(checksum, 16);
  central.writeUInt32LE(data.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(fileName.length, 28);
  central.writeUInt16LE(0, 30);
  central.writeUInt16LE(0, 32);
  central.writeUInt16LE(0, 34);
  central.writeUInt16LE(0, 36);
  central.writeUInt32LE(0, 38);
  central.writeUInt32LE(offset, 42);
  return { local, central, fileName };
}

async function writeResponseChunk(response, chunk) {
  if (response.write(chunk)) return;
  await new Promise((resolve, reject) => {
    const cleanup = () => {
      response.off("drain", onDrain);
      response.off("close", onClose);
      response.off("error", onError);
    };
    const onDrain = () => {
      cleanup();
      resolve();
    };
    const onClose = () => {
      cleanup();
      reject(new Error("The client closed the download connection."));
    };
    const onError = (error) => {
      cleanup();
      reject(error);
    };
    response.once("drain", onDrain);
    response.once("close", onClose);
    response.once("error", onError);
  });
}

function makeArchiveFilename(plugin, originalName, usedNames) {
  const safePart = (value) =>
    value.normalize("NFKC")
      .replace(/[^A-Za-z0-9._-]+/g, "_")
      .replace(/^\.+/g, "")
      .slice(0, 80) || "plugin";
  const name = `${safePart(plugin)}-${safePart(originalName)}`;
  let uniqueName = name;
  let suffix = 2;
  while (usedNames.has(uniqueName.toLowerCase())) {
    uniqueName = `${name.replace(/\.jar$/i, "")}-${suffix}.jar`;
    suffix += 1;
  }
  usedNames.add(uniqueName.toLowerCase());
  return uniqueName;
}

function makeDownloadReport(locale, target, successes, failures, requestedMissing) {
  const spanish = locale === "es";
  const lines = [
    spanish ? "Informe de descarga de UpdateMCserver" : "UpdateMCserver download report",
    `${spanish ? "Destino" : "Target"}: Minecraft ${target.minecraftVersion} · ${target.platform}`,
    "",
    spanish
      ? `Descargados: ${successes.length} · No descargados: ${failures.length + requestedMissing.length}`
      : `Downloaded: ${successes.length} · Not downloaded: ${failures.length + requestedMissing.length}`,
    ""
  ];
  if (successes.length) {
    lines.push(spanish ? "DESCARGADOS:" : "DOWNLOADED:");
    for (const item of successes) {
      lines.push(`- ${item.plugin} (${item.source}, ${item.version}): ${item.archiveName}`);
    }
    lines.push("");
  }
  if (failures.length || requestedMissing.length) {
    lines.push(spanish ? "NO DESCARGADOS:" : "NOT DOWNLOADED:");
    for (const item of failures) {
      lines.push(`- ${item.plugin} (${item.source}, ${item.version}): ${item.reason}`);
    }
    for (const item of requestedMissing) {
      lines.push(`- ${item.plugin}: ${item.reason}`);
    }
    lines.push("");
  }
  if (!successes.length && !failures.length && !requestedMissing.length) {
    lines.push(spanish ? "No había plugins para incluir." : "There were no plugins to include.");
  }
  return Buffer.from(`${lines.join("\n")}\n`, "utf8");
}

async function handleDownloadsZip(request, response) {
  const { items, missing, minecraftVersion, platform, locale } =
    validateDownloadRequest(await readJsonBody(request));
  response.writeHead(200, {
    "Content-Type": "application/zip",
    "Content-Disposition": 'attachment; filename="updatemcserver-plugins.zip"',
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });

  const centralEntries = [];
  const successes = [];
  const failures = [];
  const usedNames = new Set();
  const dateTime = zipDateTime();
  let offset = 0;
  let archiveBytes = 0;

  const writeEntry = async (name, data) => {
    const headers = zipEntryHeaders(name, data, offset, dateTime);
    await writeResponseChunk(response, headers.local);
    await writeResponseChunk(response, headers.fileName);
    await writeResponseChunk(response, data);
    offset += headers.local.length + headers.fileName.length + data.length;
    centralEntries.push(Buffer.concat([headers.central, headers.fileName]));
  };

  for (let index = 0; index < items.length; index += 3) {
    const batch = await Promise.all(items.slice(index, index + 3).map(async (item) => {
      try {
        return { item, data: await fetchJar(item) };
      } catch (error) {
        return {
          item,
          error: error instanceof Error ? error.message : "Unknown download error."
        };
      }
    }));
    for (const result of batch) {
      if (result.error) {
        failures.push({
          plugin: result.item.plugin,
          source: result.item.source,
          version: result.item.version,
          reason: result.error
        });
        continue;
      }
      if (archiveBytes + result.data.length > maxArchiveBytes) {
        failures.push({
          plugin: result.item.plugin,
          source: result.item.source,
          version: result.item.version,
          reason: "The ZIP exceeds the 500 MiB total download limit."
        });
        continue;
      }
      const archiveName = makeArchiveFilename(
        result.item.plugin,
        result.item.fileName,
        usedNames
      );
      await writeEntry(archiveName, result.data);
      archiveBytes += result.data.length;
      successes.push({
        plugin: result.item.plugin,
        source: result.item.source,
        version: result.item.version,
        archiveName
      });
    }
  }

  const report = makeDownloadReport(
    locale,
    { minecraftVersion, platform },
    successes,
    failures,
    missing
  );
  const reportName = "download-report.txt";
  const reportHeaders = zipEntryHeaders(reportName, report, offset, dateTime);
  await writeResponseChunk(response, reportHeaders.local);
  await writeResponseChunk(response, reportHeaders.fileName);
  await writeResponseChunk(response, report);
  offset += reportHeaders.local.length + reportHeaders.fileName.length + report.length;
  centralEntries.push(Buffer.concat([reportHeaders.central, reportHeaders.fileName]));

  const centralOffset = offset;
  const centralDirectory = Buffer.concat(centralEntries);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(centralEntries.length, 8);
  end.writeUInt16LE(centralEntries.length, 10);
  end.writeUInt32LE(centralDirectory.length, 12);
  end.writeUInt32LE(centralOffset, 16);
  end.writeUInt16LE(0, 20);
  response.end(Buffer.concat([centralDirectory, end]));
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url || "/", "http://localhost");
  if (request.method === "POST" && requestUrl.pathname === "/api/downloads.zip") {
    try {
      await handleDownloadsZip(request, response);
    } catch (error) {
      if (response.headersSent) {
        response.destroy();
      } else {
        const status = Number.isInteger(error?.status) ? error.status : 500;
        const message = error instanceof Error ? error.message : "The ZIP could not be created.";
        sendJson(response, status, { error: message });
      }
    }
    return;
  }
  if (request.method !== "GET") {
    response.writeHead(405, { Allow: "GET" });
    response.end("Método no permitido.");
    return;
  }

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
