import assert from "node:assert/strict";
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
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<select id="languageSelect"/);
  assert.match(html, /<option value="es">Español<\/option>/);
  assert.match(html, /id="themeToggle"/);
  assert.match(html, /aria-pressed="false"/);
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
