import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { after, before, test } from "node:test";
import { server } from "../server.js";

let origin;

before(async () => {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  origin = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("serves the application shell with its security headers", async () => {
  const response = await fetch(origin);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /<html lang="en" data-theme="dark">/);
  assert.match(html, /id="languagePicker"/);
  assert.match(html, /data-language="es"/);
  assert.match(html, /class="flag-icon" viewBox="0 0 60 30"/);
  assert.match(html, /class="flag-icon" viewBox="0 0 24 16"/);
  assert.doesNotMatch(html, /🇬🇧|🇪🇸/);
  assert.match(html, /id="themeToggle"/);
  assert.match(html, /id="themeToggle"[\s\S]*?aria-pressed="true"/);
  assert.doesNotMatch(html, /<header\b/);
  assert.match(html, /Modrinth/);
  assert.match(html, /Hangar/);
  assert.doesNotMatch(html, /Spigot|Spiget/);
  assert.doesNotMatch(html, /<footer\b/);
  assert.match(response.headers.get("content-security-policy"), /connect-src 'self'/);
});

test("serves light and dark theme styles", async () => {
  const response = await fetch(`${origin}/styles.css`);
  const css = await response.text();

  assert.equal(response.status, 200);
  assert.match(css, /:root\[data-theme="dark"\]/);
  assert.match(css, /--page: #111815/);
});

test("rejects download URLs outside the catalog file hosts", async () => {
  const response = await fetch(`${origin}/api/downloads.zip`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: [{
        plugin: "Example",
        source: "modrinth",
        version: "1.0",
        fileName: "example.jar",
        url: "https://example.com/example.jar"
      }],
      missing: []
    })
  });

  assert.equal(response.status, 400);
});

test("creates a ZIP with downloaded JARs and a missing-plugin report", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const requestUrl = new URL(url);
    if (requestUrl.pathname.includes("redirect")) {
      return new Response(null, {
        status: 302,
        headers: { location: "https://example.com/redirect.jar" }
      });
    }
    if (requestUrl.pathname.includes("broken")) {
      return new Response("Not found", { status: 404 });
    }
    return new Response(Buffer.from("sample jar contents"), {
      status: 200,
      headers: { "content-length": "19" }
    });
  };

  try {
    const response = await originalFetch(`${origin}/api/downloads.zip`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locale: "es",
        minecraftVersion: "1.21.4",
        platform: "PAPER",
        items: [{
          plugin: "Example",
          source: "modrinth",
          version: "1.0",
          fileName: "example.jar",
          integrity: {
            algorithm: "sha256",
            value: createHash("sha256").update("sample jar contents").digest("hex")
          },
          url: "https://cdn.modrinth.com/data/project/versions/version/example.jar"
        }, {
          plugin: "BrokenPlugin",
          source: "hangar",
          version: "2.0",
          fileName: "broken.jar",
          url: "https://hangarcdn.papermc.io/plugins/owner/project/versions/2/PAPER/broken.jar"
        }, {
          plugin: "CorruptedPlugin",
          source: "modrinth",
          version: "3.0",
          fileName: "checksum.jar",
          integrity: { algorithm: "sha256", value: "0".repeat(64) },
          url: "https://cdn.modrinth.com/data/project/versions/version/checksum.jar"
        }, {
          plugin: "RedirectedPlugin",
          source: "modrinth",
          version: "4.0",
          fileName: "redirect.jar",
          url: "https://cdn.modrinth.com/data/project/versions/version/redirect.jar"
        }],
        missing: [{ plugin: "MissingPlugin", reason: "No compatible JAR." }]
      })
    });
    const archive = Buffer.from(await response.arrayBuffer());

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "application/zip");
    assert.equal(archive.readUInt32LE(0), 0x04034b50);

    const entries = new Map();
    let offset = 0;
    while (archive.readUInt32LE(offset) === 0x04034b50) {
      const fileNameLength = archive.readUInt16LE(offset + 26);
      const extraLength = archive.readUInt16LE(offset + 28);
      const dataLength = archive.readUInt32LE(offset + 18);
      const fileNameStart = offset + 30;
      const dataStart = fileNameStart + fileNameLength + extraLength;
      const fileName = archive.toString("utf8", fileNameStart, fileNameStart + fileNameLength);
      entries.set(fileName, archive.subarray(dataStart, dataStart + dataLength));
      offset = dataStart + dataLength;
    }

    assert.equal(entries.get("Example-example.jar").toString(), "sample jar contents");
    assert.match(entries.get("download-report.txt").toString(), /MissingPlugin/);
    assert.match(entries.get("download-report.txt").toString(), /Minecraft 1\.21\.4 · PAPER/);
    assert.match(entries.get("download-report.txt").toString(), /Descargados: 1 · No descargados: 4/);
    assert.match(entries.get("download-report.txt").toString(), /BrokenPlugin.*HTTP 404/);
    assert.match(entries.get("download-report.txt").toString(), /CorruptedPlugin.*checksum verification/);
    assert.match(entries.get("download-report.txt").toString(), /RedirectedPlugin.*untrusted URL/);
    assert.equal(archive.readUInt32LE(archive.length - 22), 0x06054b50);
    assert.equal(archive.readUInt16LE(archive.length - 12), 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("returns 404 for unlisted static paths and API routes", async () => {
  const staticResponse = await fetch(`${origin}/server.js`);
  const apiResponse = await fetch(`${origin}/api/unknown`);

  assert.equal(staticResponse.status, 404);
  assert.equal(apiResponse.status, 404);
});

test("validates catalog input before making upstream requests", async () => {
  const missingQuery = await fetch(`${origin}/api/modrinth/search`);
  const invalidPlatform = await fetch(
    `${origin}/api/hangar/projects/Owner/Plugin/versions?platform=OTHER`
  );
  const missingLoader = await fetch(
    `${origin}/api/modrinth/projects/abcdefgh/versions?gameVersion=1.21.4`
  );

  assert.equal(missingQuery.status, 400);
  assert.equal(invalidPlatform.status, 400);
  assert.equal(missingLoader.status, 400);
});

test("rejects non-GET requests", async () => {
  const response = await fetch(origin, { method: "POST" });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET");
});
