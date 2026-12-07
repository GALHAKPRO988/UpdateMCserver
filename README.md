# UpdateMCserver

UpdateMCserver is a web app for Minecraft server administrators. It checks
whether plugins have published versions for a target Minecraft version and
platform by querying the live **Modrinth** and **Hangar** catalogs.

The app does not install, download, or modify plugins on your Minecraft server.
It helps you review compatibility information before planning an update.

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Install and run](#install-and-run)
- [Using the app](#using-the-app)
- [How results are determined](#how-results-are-determined)
- [Import and export](#import-and-export)
- [APIs](#apis)
- [Architecture and configuration](#architecture-and-configuration)
- [Tests](#tests)
- [Known limitations](#known-limitations)
- [License recommendation](#license-recommendation)

## Features

- Paste a plugin list, upload files, or drag and drop them onto the page.
- Read plugin names from `.txt`, `.csv`, `.log`, and `.jar` files.
- Choose a Minecraft version from Modrinth's official game-version list.
- Optionally include snapshots and pre-releases in the version selector.
- Check Paper, Velocity, and Waterfall platforms.
- Query Modrinth and Hangar for each plugin.
- Review each catalog's status, compatible versions, publication dates, and links.
- See search suggestions when no exact match is found; suggestions are never
  reported as confirmed compatibility.
- Filter results and review a compatibility summary.
- Download results as CSV or save and import a JSON session.
- Download the latest compatible JAR per plugin as a ZIP, with a text report of
  successes and anything that could not be downloaded.
- Use a responsive interface with keyboard support and accessible status
  announcements.
- Use English by default or choose Spanish from the flag-based language menu.
- Toggle between dark (the default) and light themes with the sun/moon button;
  the selected theme is saved in the browser.

## Requirements

- **Node.js 18 or later.** The server uses built-in Node features such as `fetch`;
  there are no third-party package dependencies.
- Outbound HTTPS access to:
  - `api.modrinth.com`
  - `hangar.papermc.io`
  - `cdn.modrinth.com`
  - `hangarcdn.papermc.io`
- An available local port (default: `3000`).

No API tokens, credentials, or database are required. The server supplies the
identifying `User-Agent` required by Modrinth and spaces requests to that service.

## Install and run

Clone the repository and enter its directory:

```sh
git clone https://github.com/GALHAKPRO988/UpdateMCserver.git
cd UpdateMCserver
```

Start the app:

```sh
npm start
```

Open <http://localhost:3000> in your browser. You do not need to run
`npm install`; the project has no third-party dependencies.

### Change the port

The server reads the port from the `PORT` environment variable. If it is not set,
the server uses `3000`.

Linux or macOS:

```sh
PORT=3001 npm start
```

PowerShell:

```powershell
$env:PORT = "3001"
npm start
```

For either example, open <http://localhost:3001>.

### Stop the server

Press `Ctrl+C` in the terminal where the server is running.

## Using the app

### 1. Add your plugins

Paste plugin names into the text box, or select/drop `.txt`, `.csv`, `.log`, or
`.jar` files.

- Names can be separated by newlines, commas, semicolons, or tabs.
- For `.jar` files, the filename is used without its extension or directory.
  For example, `plugins/WorldEdit.jar` becomes `WorldEdit`.
- Empty lines, lines starting with `#`, and common headers such as `plugin` or
  `name` are ignored.
- Duplicates are removed without regard to letter case, spaces, or punctuation.
  The first spelling is kept.
- A maximum of **200 plugin names** is processed.

For more reliable matches, use a project's usual name or slug rather than a
filename containing version numbers or other extra information. For CSV files,
the app uses the first column as the plugin name.

### 2. Choose the target

The Minecraft version selector is populated from Modrinth's official API. It
includes `release` versions by default. Enable **Include snapshots and
pre-releases** to include the other version types published by that service.

Choose the server platform:

- **Paper**
- **Velocity**
- **Waterfall**

The selected platform is sent to the catalogs during each check. The snapshots
setting controls which Minecraft versions can be selected; it does not
independently filter plugin releases published by the catalogs.

### 3. Run a check

Select **Check compatibility**. Up to three plugins are processed concurrently,
and both catalogs are queried for each plugin. Progress is displayed as requests
complete.

Results remain in the same order as the input list. Each result shows Modrinth
and Hangar separately. Open **Details** to review matching versions, dates,
errors, and search suggestions.

### 4. Review and filter

The summary groups plugins into these categories:

- **Compatible version found**: at least one catalog confirms a version for the
  selected target.
- **No compatible version found**: no compatibility was confirmed in the
  available results. An error in one catalog does not prevent the other catalog
  from confirming compatibility.
- **Both catalogs returned errors**: both catalog requests failed for the
  plugin.

Use the filters to show all results, compatible plugins, plugins without a
confirmed version, or plugins for which both catalogs returned errors.

### Download compatible JARs

After a compatibility check, select **Download compatible JARs (.zip)**. The
app picks the newest compatible JAR in the results for each plugin, preferring
Modrinth when both catalogs have a downloadable match. The ZIP contains the JARs
and `download-report.txt`, which lists successful downloads and plugins that
had no compatible downloadable file or encountered an error. Download failures
for one plugin do not prevent the others from being included. When the catalog
provides a file checksum, the server verifies it before including the JAR. The
report identifies the selected Minecraft version and server platform.

The archive endpoint accepts only HTTPS file URLs on Modrinth's or Hangar's
official CDN hosts. It follows only same-host redirects and limits each JAR to
50 MiB and the total downloaded JAR data to 500 MiB.

## How results are determined

Search results are not assumed to be the requested project. The app compares the
input with Modrinth's project title and slug, and with names and slugs returned
by Hangar. The comparison ignores case and non-alphanumeric characters. If
there is no exact match, up to three suggestions are displayed for manual
review. Each catalog search returns at most ten candidates; a project outside
those results cannot be confirmed by name in that check.

For Modrinth, the app requests project versions for the selected Minecraft
version and loader. A publication is considered compatible when its metadata
lists both values.

For Hangar, the app requests up to 25 recent project versions for the selected
platform and checks their platform dependencies against the Minecraft version.
It also considers the compatibility list declared on the project page. If the
project page declares support but none of the queried versions individually
lists the target version, the result says so explicitly.

**“No compatible version found” does not prove that a plugin is incompatible.**
The project may not be listed in these catalogs, may use another name, may not
declare compatibility, or may have a relevant release outside Hangar's recent
versions. Review the details and the project's official page before updating an
important server.

Network errors, rate limits, HTTP errors, and invalid responses are reported for
each catalog. If one catalog is unavailable, results from the other can still be
useful.

## Import and export

### CSV

**Download CSV** exports all results from the current check, not only those
visible under the selected filter. It includes the plugin, target, status,
matched projects, and compatible versions from both catalogs. The file is UTF-8
encoded and can be opened in spreadsheet software.

**Download compatible JARs (.zip)** creates an archive with the selected JAR
files and `download-report.txt`. A plugin without a matching compatible JAR is
listed in the report rather than silently omitted.

### JSON sessions

**Save JSON session** creates a snapshot containing the Minecraft version,
platform, plugin list, results, and export timestamp. Select **Import session**
to load a previously saved file. The app validates the session format and limits
imported data before displaying it.

An imported session lets you review an earlier report or run a new check using
its plugin list. Saved results are a snapshot and **are not refreshed
automatically**. Run another check to get current catalog data.

## APIs

### Modrinth

Documentation: [official Modrinth API documentation](https://docs.modrinth.com/api/).

The local server calls:

- `GET /v2/tag/game_version` to load Minecraft versions.
- `GET /v2/search` to search plugin projects.
- `GET /v2/project/{id}/version` to check the loaders and game versions declared
  by project releases.

### Hangar

Documentation: [official Hangar API documentation](https://hangar.papermc.io/api-docs).

The local server calls:

- `GET /api/v1/projects` to search projects.
- `GET /api/v1/projects/{namespace}/{slug}/versions` to retrieve recent versions
  for the selected platform.

Local routes start with `/api/` and only support the operations needed by this
app. `POST /api/downloads.zip` builds the JAR archive and report; it only fetches
HTTPS files from Modrinth's and Hangar's official CDN hosts. It does not act as
an open proxy that accepts arbitrary remote hosts.

## Architecture and configuration

This repository contains an app with no framework or build step:

- `server.js`: Node HTTP server that serves the static files and queries the
  external APIs with an identifying `User-Agent`. Catalog requests time out
  after 15 seconds; JAR downloads use the restricted ZIP endpoint.
- `index.html`: accessible interface structure and forms.
- `styles.css`: responsive styles and reduced-motion support.
- `app.js`: list import, catalog requests, result rendering, filters, language
  switching, and exports.
- `test/server.test.js`: HTTP server tests.
- `package.json`: start and test commands; no dependencies.

The server listens on `0.0.0.0` and the port specified by `PORT` (default
`3000`). To access it from other machines or deploy it, configure network access
and an HTTPS reverse proxy for your environment. The app does not include user
authentication: do not expose it directly to the public Internet for
multi-user use without adding appropriate access controls. Plugin names entered
for searches are sent to Modrinth and Hangar; selected JAR files are fetched
from their official CDNs by the local server.

No special server features, database, or secrets need to be configured.

## Tests

Run the included test suite:

```sh
npm test
```

The tests verify that the server serves the application and its security
headers, rejects unlisted routes and non-`GET` methods, and validates request
parameters before contacting external services.

To manually test the catalog flow, run `npm start`, open the app, try known names
such as `EssentialsX` or `WorldEdit`, select a version and platform, and run a
check. Results depend on the current availability and metadata of the external
services.

## Known limitations

- Search is limited to ten candidates per catalog and only confirms exact name
  or slug matches. Aliases, filenames with suffixes, forks, and custom names may
  require manual review.
- Hangar returns at most 25 recent versions per request. An older version may
  not appear in the details even when the project page declares support for the
  selected Minecraft version.
- Compatibility metadata is maintained by plugin authors and may be
  incomplete, outdated, or expressed differently between catalogs.
- Results depend on Modrinth and Hangar availability, rate limits, and responses.
  Run a fresh check before making update decisions.
- The app does not install plugins, verify `.jar` files, inspect a server's
  contents, or guarantee that different plugins work together.
- The included server has no login system and is not intended for direct
  multi-user exposure to the public Internet.

## License recommendation

This repository does not currently include a license file. For this small,
standalone application, **MIT** is a straightforward permissive choice: it allows
reuse, modification, and redistribution while requiring the copyright and
license notice to be retained. Add a `LICENSE` file with the full MIT license
text and the copyright holder/year before describing the project as MIT-licensed.
If you prefer to require redistributed derivatives to remain under the same
license, consider GPL-3.0 instead.
