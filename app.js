const MAX_PLUGINS = 200;
const MODRINTH_LOADERS = {
  PAPER: "paper",
  VELOCITY: "velocity",
  WATERFALL: "waterfall"
};
const PLATFORM_LABELS = {
  PAPER: "Paper",
  VELOCITY: "Velocity",
  WATERFALL: "Waterfall"
};
const PROVIDERS = [
  ["modrinth", "Modrinth"],
  ["hangar", "Hangar"]
];

const TRANSLATIONS = {
  en: {
    skipLink: "Skip to content",
    metaDescription: "Check which Minecraft plugins have compatible versions on Modrinth and Hangar.",
    languageLabel: "Language",
    preferencesLabel: "Display preferences",
    switchToDarkMode: "Switch to dark mode",
    switchToLightMode: "Switch to light mode",
    eyebrow: "A tool for server administrators",
    pageTitle: "Are your plugins ready for the next Minecraft version?",
    introCopy: "Check published versions on Modrinth and Hangar against your server's plugin list.",
    workspaceLabel: "Compatibility check setup",
    pluginListTitle: "Your plugin list",
    pluginListSubtitle: "Paste plugin names or upload a .txt, .csv, .log, or .jar file.",
    pluginNamesLabel: "Plugin names",
    pluginHelp: "Separate names with a newline, comma, or semicolon. You can also drop .jar files. Up to 200 names are processed.",
    pluginCount: "{count} {pluginWord}{maximum}",
    plugin: "plugin",
    plugins: "plugins",
    maximum: " (maximum)",
    fileInputLabel: "Choose plugin list or .jar files",
    dropFiles: "Drop files here",
    orBrowse: "or click to browse",
    targetTitle: "Target",
    targetSubtitle: "Choose your server's Minecraft version and platform.",
    minecraftVersionLabel: "Minecraft version",
    loadingVersionsOption: "Loading versions…",
    noVersionsOption: "No versions available",
    importedVersion: "(imported)",
    platformLabel: "Platform",
    platformHint: "Platforms listed by both catalogs.",
    includeSnapshots: "Include snapshots and pre-releases",
    checkCompatibility: "Check compatibility",
    checkingButton: "Checking…",
    privacyNote: "Your list is only used to query the catalogs.",
    howItWorks: "How it works",
    howItWorksCopy: "We look for exact matches and check their published versions for your platform.",
    legendCompatible: "Compatible: a version is published for your target.",
    legendMissing: "No compatible version found.",
    legendError: "A catalog could not be reached.",
    sourceNote: "Results come directly from",
    preparingCheck: "Preparing check…",
    summaryEyebrow: "Compatibility summary",
    resultsTitle: "Results",
    exportActionsLabel: "Export or import results",
    downloadCsv: "Download CSV",
    downloadZip: "Download compatible JARs (.zip)",
    preparingZip: "Preparing ZIP…",
    zipPreparing: "Preparing the plugin JAR archive…",
    zipReady: "The JAR archive is ready; the ZIP contains a download report.",
    zipFailed: "Could not create the ZIP archive: {error}",
    zipServerNeedsRestart: "This server process predates ZIP downloads. Restart UpdateMCserver and try again.",
    zipHttpError: "The server returned HTTP {status}. {detail}",
    noCompatibleJar: "No compatible downloadable JAR was found for this target.",
    compatibleJarUnavailable: "Compatibility was found, but no downloadable JAR was available.",
    catalogLookupFailed: "No JAR could be selected because one or more catalog checks failed.",
    saveSession: "Save JSON session",
    importSession: "Import session",
    filterResultsLabel: "Filter results",
    filterAll: "All",
    filterCompatible: "Compatible",
    filterMissing: "No version",
    filterErrors: "Errors",
    loadingVersionsStatus: "Loading official versions…",
    versionsAvailable: "{count} versions available from Modrinth.",
    versionsUnavailable: "The API returned no versions to select.",
    versionsLoadFailed: "Could not load versions: {error}",
    invalidVersionsResponse: "The API returned an invalid version list.",
    invalidServiceResponse: "The service returned an invalid response (HTTP {status}).",
    httpError: "HTTP error {status}.",
    pluginCountSingle: "{count} plugin checked",
    pluginCountPlural: "{count} plugins checked",
    targetSummary: "{count} for Minecraft {version} · {platform}.",
    compatibleSummary: "Target support found",
    missingSummary: "No compatible version found",
    errorsSummary: "Both catalogs returned errors",
    visibleCount: "{visible} of {total}",
    emptyFilter: "There are no results for this filter.",
    exactMatchMissing: "No exact match found on {catalog}.",
    compatibleVersions: "{count} compatible version(s) published.",
    noVersionForTarget: "No version found for {version} and {platform}.",
    hangarDeclaredSupport: "Hangar declares support for {version} on {platform}; none of the 25 versions queried lists that individual version.",
    requestFailed: "Request failed",
    unknownError: "Unknown error.",
    queryError: "Query error",
    noExactMatch: "No exact match",
    noDetails: "No information available.",
    candidatesToReview: "Candidates to review manually:",
    compatibleLabel: "Compatible: {version}",
    details: "Details",
    hideDetails: "Hide details",
    checkedProgress: "Checking {completed} of {total} plugins…",
    checkingCatalogs: "Querying Modrinth and Hangar…",
    finishedCheck: "Check complete. {compatible} of {total} plugins have a compatible version.",
    csvPlugin: "Plugin",
    csvMinecraft: "Minecraft",
    csvPlatform: "Platform",
    csvStatus: "Status",
    csvModrinth: "Modrinth",
    csvModrinthVersions: "Modrinth versions",
    csvHangar: "Hangar",
    csvHangarVersions: "Hangar versions",
    statusCompatible: "Compatible",
    statusError: "Error",
    statusMissing: "No version",
    sessionImported: "Imported session.",
    invalidSession: "This file is not a valid UpdateMCserver session.",
    sessionNoPlugins: "The session does not contain any valid plugins.",
    importedSessionResults: "Imported session with {count} results.",
    importedSessionPlugins: "Imported session with {count} plugins. Run a check to refresh the results.",
    filesLoaded: "Loaded {count} plugins from the selected files.",
    readFilesFailed: "Could not read the selected files: {error}",
    importFailed: "Could not import the session: {error}",
    unknownProviderError: "The catalog returned an unknown error.",
    invalidModrinthVersions: "Modrinth returned an invalid version list.",
    invalidHangarVersions: "Hangar returned an invalid version list.",
    invalidHangarProject: "Hangar did not return the project's namespace and slug.",
    importedPlugin: "Plugin",
    upstreamErrorPrefix: "External service request failed",
    noVersionName: "Unnamed version",
    noProjectName: "Project",
    invalidHangarRoute: "The Hangar route or platform is invalid.",
    invalidQuery: "The query parameter \"{key}\" is invalid.",
    unknownApiRoute: "API route not found.",
    fileReadError: "File could not be read.",
  },
  es: {
    skipLink: "Saltar al contenido",
    metaDescription: "Comprueba qué plugins de Minecraft tienen versiones compatibles en Modrinth y Hangar.",
    languageLabel: "Idioma",
    preferencesLabel: "Preferencias de visualización",
    switchToDarkMode: "Cambiar a modo oscuro",
    switchToLightMode: "Cambiar a modo claro",
    eyebrow: "Herramienta para administradores",
    pageTitle: "¿Tus plugins están listos para la próxima versión de Minecraft?",
    introCopy: "Comprueba las versiones publicadas en Modrinth y Hangar con la lista de plugins de tu servidor.",
    workspaceLabel: "Configuración de la comprobación",
    pluginListTitle: "Tu lista de plugins",
    pluginListSubtitle: "Pega los nombres o carga un archivo .txt, .csv, .log o .jar.",
    pluginNamesLabel: "Nombres de plugins",
    pluginHelp: "Separa los nombres por línea, coma o punto y coma. También puedes soltar archivos .jar. Se procesan hasta 200 nombres.",
    pluginCount: "{count} {pluginWord}{maximum}",
    plugin: "plugin",
    plugins: "plugins",
    maximum: " (máximo)",
    fileInputLabel: "Seleccionar archivos de lista o archivos .jar",
    dropFiles: "Arrastra archivos aquí",
    orBrowse: "o haz clic para buscarlos",
    targetTitle: "Destino",
    targetSubtitle: "Selecciona la versión de Minecraft y plataforma de tu servidor.",
    minecraftVersionLabel: "Versión de Minecraft",
    loadingVersionsOption: "Cargando versiones…",
    noVersionsOption: "No hay versiones disponibles",
    importedVersion: "(importada)",
    platformLabel: "Plataforma",
    platformHint: "Plataformas publicadas en ambos catálogos.",
    includeSnapshots: "Incluir snapshots y versiones preliminares",
    checkCompatibility: "Comprobar compatibilidad",
    checkingButton: "Comprobando…",
    privacyNote: "La lista solo se usa para consultar los catálogos.",
    howItWorks: "Cómo funciona",
    howItWorksCopy: "Buscamos coincidencias exactas y comprobamos sus versiones publicadas para tu plataforma.",
    legendCompatible: "Compatible: hay una versión publicada para el destino.",
    legendMissing: "No se encontró una versión compatible.",
    legendError: "No se pudo consultar uno de los catálogos.",
    sourceNote: "Los resultados provienen directamente de",
    preparingCheck: "Preparando comprobación…",
    summaryEyebrow: "Resumen de compatibilidad",
    resultsTitle: "Resultados",
    exportActionsLabel: "Exportar o importar resultados",
    downloadCsv: "Descargar CSV",
    downloadZip: "Descargar JAR compatibles (.zip)",
    preparingZip: "Preparando ZIP…",
    zipPreparing: "Preparando el archivo ZIP de plugins…",
    zipReady: "El archivo JAR está listo; el ZIP incluye un informe de descarga.",
    zipFailed: "No se pudo crear el archivo ZIP: {error}",
    zipServerNeedsRestart: "Este proceso del servidor es anterior a la función ZIP. Reinicia UpdateMCserver e inténtalo de nuevo.",
    zipHttpError: "El servidor respondió con HTTP {status}. {detail}",
    noCompatibleJar: "No se encontró un JAR descargable compatible con este destino.",
    compatibleJarUnavailable: "Se encontró compatibilidad, pero no había un JAR descargable.",
    catalogLookupFailed: "No se pudo seleccionar un JAR porque falló alguna consulta al catálogo.",
    saveSession: "Guardar sesión JSON",
    importSession: "Importar sesión",
    filterResultsLabel: "Filtrar resultados",
    filterAll: "Todos",
    filterCompatible: "Compatibles",
    filterMissing: "Sin versión",
    filterErrors: "Con errores",
    loadingVersionsStatus: "Consultando versiones oficiales…",
    versionsAvailable: "{count} versiones disponibles en Modrinth.",
    versionsUnavailable: "La API no devolvió versiones para seleccionar.",
    versionsLoadFailed: "No se pudieron cargar las versiones: {error}",
    invalidVersionsResponse: "La API devolvió una lista de versiones no válida.",
    invalidServiceResponse: "El servicio respondió con un formato no válido (HTTP {status}).",
    httpError: "Error HTTP {status}.",
    pluginCountSingle: "{count} plugin comprobado",
    pluginCountPlural: "{count} plugins comprobados",
    targetSummary: "{count} para Minecraft {version} · {platform}.",
    compatibleSummary: "Compatibilidad indicada para el destino",
    missingSummary: "Sin versión compatible",
    errorsSummary: "Error en ambos catálogos",
    visibleCount: "{visible} de {total}",
    emptyFilter: "No hay resultados para este filtro.",
    exactMatchMissing: "No se encontró una coincidencia exacta en {catalog}.",
    compatibleVersions: "{count} versión(es) compatible(s) publicadas.",
    noVersionForTarget: "No hay una versión para {version} y {platform}.",
    hangarDeclaredSupport: "Hangar declara soporte para {version} en {platform}; ninguna de las 25 versiones consultadas enumera esa versión individualmente.",
    requestFailed: "Error de consulta",
    unknownError: "Error desconocido.",
    queryError: "Error de consulta",
    noExactMatch: "Sin coincidencia exacta",
    noDetails: "Sin información disponible.",
    candidatesToReview: "Candidatos para revisar manualmente:",
    compatibleLabel: "Compatible: {version}",
    details: "Detalles",
    hideDetails: "Ocultar detalles",
    checkedProgress: "Comprobando {completed} de {total} plugins…",
    checkingCatalogs: "Consultando Modrinth y Hangar…",
    finishedCheck: "Comprobación finalizada. {compatible} de {total} plugins tienen una versión compatible.",
    csvPlugin: "Plugin",
    csvMinecraft: "Minecraft",
    csvPlatform: "Plataforma",
    csvStatus: "Estado",
    csvModrinth: "Modrinth",
    csvModrinthVersions: "Versiones Modrinth",
    csvHangar: "Hangar",
    csvHangarVersions: "Versiones Hangar",
    statusCompatible: "Compatible",
    statusError: "Error",
    statusMissing: "Sin versión",
    sessionImported: "Sesión importada.",
    invalidSession: "El archivo no contiene una sesión UpdateMCserver válida.",
    sessionNoPlugins: "La sesión no contiene plugins válidos.",
    importedSessionResults: "Sesión importada con {count} resultados.",
    importedSessionPlugins: "Sesión importada con {count} plugins. Ejecuta una comprobación para actualizar resultados.",
    filesLoaded: "Se cargaron {count} plugins desde los archivos seleccionados.",
    readFilesFailed: "No se pudieron leer los archivos: {error}",
    importFailed: "No se pudo importar la sesión: {error}",
    unknownProviderError: "Error desconocido.",
    invalidModrinthVersions: "Modrinth devolvió una lista de versiones no válida.",
    invalidHangarVersions: "Hangar devolvió una lista de versiones no válida.",
    invalidHangarProject: "Hangar no devolvió el namespace y slug del proyecto.",
    importedPlugin: "Plugin",
    upstreamErrorPrefix: "No se pudo consultar el servicio externo",
    noVersionName: "Versión sin nombre",
    noProjectName: "Proyecto",
    invalidHangarRoute: "La ruta o plataforma de Hangar no es válida.",
    invalidQuery: "El parámetro \"{key}\" no es válido.",
    unknownApiRoute: "Ruta API no encontrada.",
    fileReadError: "No se pudo leer el archivo.",
  }
};

const elements = {
  form: document.querySelector("#checkForm"),
  languagePicker: document.querySelector("#languagePicker"),
  languageMenuButton: document.querySelector("#languageMenuButton"),
  languageFlag: document.querySelector("#languageFlag"),
  languageName: document.querySelector("#languageName"),
  languageOptions: document.querySelectorAll("[data-language]"),
  themeToggle: document.querySelector("#themeToggle"),
  themeIcon: document.querySelector("#themeIcon"),
  themeColor: document.querySelector("#themeColor"),
  pluginList: document.querySelector("#pluginList"),
  pluginFiles: document.querySelector("#pluginFiles"),
  dropZone: document.querySelector("#dropZone"),
  pluginCount: document.querySelector("#pluginCount"),
  version: document.querySelector("#minecraftVersion"),
  versionStatus: document.querySelector("#versionStatus"),
  platform: document.querySelector("#platform"),
  includeSnapshots: document.querySelector("#includeSnapshots"),
  checkButton: document.querySelector("#checkButton"),
  activity: document.querySelector("#activity"),
  activityText: document.querySelector("#activityText"),
  resultsSection: document.querySelector("#resultsSection"),
  resultsDescription: document.querySelector("#resultsDescription"),
  summary: document.querySelector("#summary"),
  results: document.querySelector("#results"),
  filters: document.querySelector("#filters"),
  visibleCount: document.querySelector("#visibleCount"),
  exportCsv: document.querySelector("#exportCsv"),
  exportJson: document.querySelector("#exportJson"),
  downloadZip: document.querySelector("#downloadZip"),
  importSessionButton: document.querySelector("#importSessionButton"),
  sessionFile: document.querySelector("#sessionFile"),
  announcements: document.querySelector("#announcements")
};

const state = {
  locale: "en",
  theme: "dark",
  plugins: [],
  results: [],
  filter: "all",
  scanning: false,
  downloadingZip: false,
  versions: [],
  versionLoadStatus: "loading",
  versionLoadError: "",
  completed: 0,
  total: 0,
  importedVersion: ""
};

function t(key, params = {}) {
  const template = TRANSLATIONS[state.locale][key] || TRANSLATIONS.en[key] || key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ""));
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = state.theme;
  const isDark = state.theme === "dark";
  const icon = isDark
    ? `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>`
    : `<svg viewBox="0 0 24 24"><path d="M20.985 12.486A9 9 0 1 1 11.514 3.015a7 7 0 0 0 9.471 9.471Z"></path></svg>`;
  const label = t(isDark ? "switchToLightMode" : "switchToDarkMode");
  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
  elements.themeToggle.setAttribute("aria-label", label);
  elements.themeToggle.title = label;
  elements.themeIcon.innerHTML = icon;
  elements.themeColor.content = isDark ? "#111815" : "#f5f7f4";
}

function initializeTheme() {
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("updatemcserver-theme") || "dark";
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
  }
  applyTheme(savedTheme);
}

function toggleTheme() {
  const nextTheme = state.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("updatemcserver-theme", nextTheme);
  } catch (error) {
    console.warn("Could not save the theme preference.", error);
  }
}

function localizedApiError(message) {
  const upstreamPrefix = "No se pudo consultar el servicio externo: ";
  if (message.startsWith(upstreamPrefix)) {
    return `${t("upstreamErrorPrefix")}: ${message.slice(upstreamPrefix.length)}`;
  }
  const invalidQuery = message.match(/^El parámetro "([^"]+)" no es válido\.$/);
  if (invalidQuery) return t("invalidQuery", { key: invalidQuery[1] });
  if (message === "La ruta o plataforma de Hangar no es válida.") {
    return t("invalidHangarRoute");
  }
  if (message === "Ruta API no encontrada.") return t("unknownApiRoute");
  return message;
}

function languageFlagSvg(locale) {
  if (locale === "es") {
    return `<svg class="flag-icon" viewBox="0 0 24 16"><path fill="#aa151b" d="M0 0h24v16H0z"></path><path fill="#f1bf00" d="M0 4h24v8H0z"></path><path fill="#aa151b" d="M8 6h3v4H8z"></path><path fill="#f1bf00" d="M8.5 6.5h2v1h-2zm0 2h2v1h-2z"></path></svg>`;
  }
  return `<svg class="flag-icon" viewBox="0 0 60 30"><path fill="#012169" d="M0 0h60v30H0z"></path><path fill="none" d="M0 0 60 30M60 0 0 30" stroke="#fff" stroke-width="6"></path><path fill="none" d="M0 0 60 30M60 0 0 30" stroke="#c8102e" stroke-width="2"></path><path fill="none" d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"></path><path fill="none" d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"></path></svg>`;
}

function applyLanguage(locale = state.locale) {
  state.locale = locale === "es" ? "es" : "en";
  applyTheme(state.theme);
  const isSpanish = state.locale === "es";
  const selectedLanguage = isSpanish ? "Español" : "English";
  elements.languageFlag.innerHTML = languageFlagSvg(state.locale);
  elements.languageName.textContent = selectedLanguage;
  elements.languageMenuButton.setAttribute(
    "aria-label",
    `${t("languageLabel")}: ${selectedLanguage}`
  );
  elements.languageOptions.forEach((option) => {
    option.setAttribute("aria-pressed", String(option.dataset.language === state.locale));
    option.querySelector(".language-flag").innerHTML = languageFlagSvg(option.dataset.language);
  });
  document.documentElement.lang = state.locale;
  document.title = `UpdateMCserver — ${state.locale === "es" ? "comprobador de plugins" : "Minecraft plugin checker"}`;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", t(element.dataset.i18nContent));
  });
  if (state.downloadingZip) {
    elements.downloadZip.textContent = t("preparingZip");
  }
  if (state.versionLoadStatus === "loading") {
    elements.version.replaceChildren(new Option(t("loadingVersionsOption"), ""));
  } else if (state.versionLoadStatus === "error") {
    elements.version.replaceChildren(
      new Option(t("versionsLoadFailed", { error: state.versionLoadError }), "")
    );
  } else {
    renderVersionOptions();
  }
  updatePluginCount();
  updateVersionStatus();
  updateCheckButton();
  if (state.scanning) {
    elements.checkButton.innerHTML = `${t("checkingButton")} <span aria-hidden="true">…</span>`;
    updateProgress();
  } else {
    elements.checkButton.innerHTML = `${t("checkCompatibility")} <span aria-hidden="true">→</span>`;
  }
  if (!elements.resultsSection.hidden) renderAllResults();
}

function updatePluginCount() {
  const count = state.plugins.length;
  const pluginWord = count === 1 ? t("plugin") : t("plugins");
  const maximum = count === MAX_PLUGINS ? t("maximum") : "";
  elements.pluginCount.textContent = t("pluginCount", { count, pluginWord, maximum });
}

function updateVersionStatus() {
  if (state.versionLoadStatus === "loading") {
    elements.versionStatus.textContent = t("loadingVersionsStatus");
  } else if (state.versionLoadStatus === "ready") {
    elements.versionStatus.textContent = t("versionsAvailable", { count: state.versions.length });
  } else if (state.versionLoadStatus === "empty") {
    elements.versionStatus.textContent = t("versionsUnavailable");
  } else {
    elements.versionStatus.textContent = t("versionsLoadFailed", { error: state.versionLoadError });
  }
}

function updateProgress() {
  elements.activityText.textContent = t("checkedProgress", {
    completed: state.completed,
    total: state.total
  });
}

function normalizeName(value) {
  return String(value || "").toLocaleLowerCase().replace(/[^a-z0-9]/g, "");
}

function parsePluginNames(text) {
  const found = [];
  const seen = new Set();
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  const firstLineFields = (lines.find((line) => line.trim()) || "").split(/[,;\t]+/);
  const hasPluginHeader =
    /^(plugin|plugin name|name)$/i.test(firstLineFields[0]?.trim().replace(/^["']|["']$/g, "")) &&
    firstLineFields.length > 1;
  for (const [lineIndex, line] of lines.entries()) {
    const cleanedLine = line.replace(/#.*$/, "").trim();
    if (!cleanedLine) continue;
    const fields = cleanedLine.split(/[,;\t]+/);
    const candidates =
      hasPluginHeader && lineIndex > 0 ? fields.slice(0, 1) : fields;
    for (const candidate of candidates) {
      const name = candidate.trim().replace(/^["'`]|["'`]$/g, "").trim();
      const withoutJar = name.replace(/\.jar$/i, "").split(/[\\/]/).pop().trim();
      if (
        !withoutJar ||
        /^(plugin|plugins|plugin name|name)$/i.test(withoutJar) ||
        seen.has(normalizeName(withoutJar))
      ) {
        continue;
      }
      seen.add(normalizeName(withoutJar));
      found.push(withoutJar);
      if (found.length === MAX_PLUGINS) return found;
    }
  }
  return found;
}

function updatePluginInput(text) {
  state.plugins = parsePluginNames(text);
  updatePluginCount();
  updateCheckButton();
}

function updateCheckButton() {
  elements.checkButton.disabled =
    state.scanning || state.plugins.length === 0 || !elements.version.value;
}

function setAnnouncement(message) {
  elements.announcements.textContent = message;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: "application/json" }
  });
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error(t("invalidServiceResponse", { status: response.status }));
  }
  if (!response.ok) {
    throw new Error(
      localizedApiError(body.error || t("httpError", { status: response.status }))
    );
  }
  return body;
}

async function loadVersions() {
  elements.version.disabled = true;
  state.versionLoadStatus = "loading";
  updateVersionStatus();
  try {
    const versions = await fetchJson("/api/modrinth/game-versions");
    if (!Array.isArray(versions)) {
      throw new Error(t("invalidVersionsResponse"));
    }
    state.versions = versions.filter(
      (version) =>
        version &&
        typeof version.version === "string" &&
        typeof version.version_type === "string"
    );
    renderVersionOptions();
    elements.version.disabled = state.versions.length === 0;
    state.versionLoadStatus = state.versions.length ? "ready" : "empty";
  } catch (error) {
    elements.version.replaceChildren(new Option(t("versionsLoadFailed", { error: error.message }), ""));
    state.versionLoadStatus = "error";
    state.versionLoadError = error.message;
    setAnnouncement(t("versionsLoadFailed", { error: error.message }));
  }
  updateVersionStatus();
  updateCheckButton();
}

function renderVersionOptions() {
  const previous = elements.version.value;
  const includePreviews = elements.includeSnapshots.checked;
  const versions = state.versions.filter(
    (version) => includePreviews || version.version_type === "release"
  );
  elements.version.replaceChildren();
  if (versions.length === 0) {
    elements.version.add(new Option(t("noVersionsOption"), ""));
    return;
  }
  for (const version of versions) {
    const label =
      version.version_type === "release"
        ? version.version
        : `${version.version} (${version.version_type === "snapshot" ? "snapshot" : state.locale === "es" ? "versión preliminar" : "pre-release"})`;
    elements.version.add(new Option(label, version.version));
  }
  if (
    state.importedVersion &&
    !versions.some((version) => version.version === state.importedVersion)
  ) {
    elements.version.add(
      new Option(`${state.importedVersion} ${t("importedVersion")}`, state.importedVersion)
    );
  }
  if ([...elements.version.options].some((option) => option.value === previous)) {
    elements.version.value = previous;
  } else {
    const latestRelease = versions.find((version) => version.version_type === "release");
    elements.version.value = (latestRelease || versions[0]).version;
  }
}

function getExactModrinthProject(hits, inputName) {
  const normalized = normalizeName(inputName);
  return hits.find(
    (hit) =>
      normalizeName(hit.title) === normalized ||
      normalizeName(hit.slug) === normalized
  );
}

function getExactHangarProject(projects, inputName) {
  const normalized = normalizeName(inputName);
  return projects.find((project) =>
    [project.name, project.slug, project.title, project.projectName]
      .filter((name) => typeof name === "string")
      .some((name) => normalizeName(name) === normalized)
  );
}

function projectSuggestions(projects, platform) {
  return projects.slice(0, 3).map((project) => {
    const slug = project.slug || project.name || project.projectName || "";
    const namespace =
      typeof project.namespace === "string"
        ? project.namespace
        : project.namespace?.owner || project.namespace?.name || "";
    return {
      name: project.title || project.name || project.slug || t("noProjectName"),
      url:
        namespace && slug
          ? `https://hangar.papermc.io/${encodeURIComponent(namespace)}/${encodeURIComponent(slug)}`
          : "https://hangar.papermc.io"
    };
  });
}

function findHangarProjectLocation(project) {
  const slug =
    project.slug ||
    project.namespace?.slug ||
    project.name ||
    project.projectName ||
    "";
  const namespace =
    typeof project.namespace === "string"
      ? project.namespace
      : project.namespace?.owner || project.namespace?.name || "";
  return { slug, namespace };
}

function extractHangarVersions(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.result)) return response.result;
  if (Array.isArray(response?.versions)) return response.versions;
  throw new Error(t("invalidHangarVersions"));
}

function includesMinecraftVersion(dependencies, platform, targetVersion) {
  if (!dependencies || typeof dependencies !== "object") return false;
  const platformVersions =
    dependencies[platform] ?? dependencies[platform.toLowerCase()];
  const values = [];
  const collect = (value) => {
    if (typeof value === "string" || typeof value === "number") {
      values.push(String(value));
    } else if (Array.isArray(value)) {
      value.forEach(collect);
    } else if (value && typeof value === "object") {
      Object.values(value).forEach(collect);
    }
  };
  collect(platformVersions);
  return values.some((value) => value === targetVersion);
}

function sortNewestFirst(versions, dateKey) {
  return [...versions].sort((a, b) => {
    const aDate = Date.parse(a[dateKey] || "") || 0;
    const bDate = Date.parse(b[dateKey] || "") || 0;
    return bDate - aDate;
  });
}

async function checkModrinth(name, targetVersion, platform) {
  const search = await fetchJson(`/api/modrinth/search?${new URLSearchParams({ query: name })}`);
  const hits = Array.isArray(search.hits) ? search.hits : [];
  const project = getExactModrinthProject(hits, name);
  if (!project) {
    return {
      status: "missing",
      messageKey: "exactMatchMissing",
      messageParams: { catalog: "Modrinth" },
      suggestions: hits.slice(0, 3).map((hit) => ({
        name: hit.title || hit.slug || t("noProjectName"),
        url: `https://modrinth.com/plugin/${encodeURIComponent(hit.slug || hit.project_id)}`
      })),
      versions: []
    };
  }

  const params = new URLSearchParams({
    gameVersion: targetVersion,
    loader: MODRINTH_LOADERS[platform]
  });
  const versions = await fetchJson(
    `/api/modrinth/projects/${encodeURIComponent(project.project_id)}/versions?${params}`
  );
  if (!Array.isArray(versions)) {
    throw new Error(t("invalidModrinthVersions"));
  }
  const compatible = versions.filter(
    (version) =>
      Array.isArray(version.game_versions) &&
      version.game_versions.includes(targetVersion) &&
      Array.isArray(version.loaders) &&
      version.loaders.includes(MODRINTH_LOADERS[platform])
  );
  return {
    status: compatible.length ? "ready" : "missing",
    messageKey: compatible.length ? "compatibleVersions" : "noVersionForTarget",
    messageParams: compatible.length
      ? { count: compatible.length }
      : { version: targetVersion, platform: PLATFORM_LABELS[platform] },
    project: {
      name: project.title || project.slug,
      slug: project.slug,
      url: `https://modrinth.com/plugin/${encodeURIComponent(project.slug || project.project_id)}`
    },
    versions: sortNewestFirst(compatible, "date_published").map((version) => {
      const jarFiles = (Array.isArray(version.files) ? version.files : [])
        .filter((file) =>
          /\.jar$/i.test(file?.filename || "") &&
          trustedDownloadUrl(file.url, "modrinth")
        )
        .sort((a, b) => Number(b.primary === true) - Number(a.primary === true));
      const primaryJar = jarFiles[0];
      const integrity = sanitizeIntegrity(primaryJar?.hashes?.sha512
        ? { algorithm: "sha512", value: primaryJar.hashes.sha512 }
        : primaryJar?.hashes?.sha1
          ? { algorithm: "sha1", value: primaryJar.hashes.sha1 }
          : undefined);
      return {
        version: version.version_number || version.name || t("noVersionName"),
        name: version.name || "",
        date: version.date_published || "",
        url: `https://modrinth.com/plugin/${encodeURIComponent(project.slug || project.project_id)}/version/${encodeURIComponent(version.id)}`,
        ...(primaryJar
          ? {
              downloadUrl: primaryJar.url,
              fileName: primaryJar.filename,
              ...(integrity ? { integrity } : {})
            }
          : {})
      };
    }),
    suggestions: []
  };
}

async function checkHangar(name, targetVersion, platform) {
  const search = await fetchJson(`/api/hangar/search?${new URLSearchParams({ query: name })}`);
  const projects = Array.isArray(search)
    ? search
    : Array.isArray(search.result)
      ? search.result
      : [];
  const project = getExactHangarProject(projects, name);
  if (!project) {
    return {
      status: "missing",
      messageKey: "exactMatchMissing",
      messageParams: { catalog: "Hangar" },
      suggestions: projectSuggestions(projects, platform),
      versions: []
    };
  }

  const location = findHangarProjectLocation(project);
  if (!location.slug || !location.namespace) {
    throw new Error(t("invalidHangarProject"));
  }
  const query = new URLSearchParams({ platform });
  const path = `/api/hangar/projects/${encodeURIComponent(location.namespace)}/${encodeURIComponent(location.slug)}/versions?${query}`;
  const response = await fetchJson(path);
  const versions = extractHangarVersions(response);
  const compatible = versions.filter((version) =>
    includesMinecraftVersion(
      version.platformDependencies || version.platform_dependencies,
      platform,
      targetVersion
    )
  );
  const declaredSupport = Array.isArray(project.supportedPlatforms?.[platform])
    ? project.supportedPlatforms[platform].includes(targetVersion)
    : false;
  const projectName = project.title || project.name || location.slug;
  return {
    status: compatible.length || declaredSupport ? "ready" : "missing",
    messageKey: compatible.length
      ? "compatibleVersions"
      : declaredSupport
        ? "hangarDeclaredSupport"
        : "noVersionForTarget",
    messageParams: compatible.length
      ? { count: compatible.length }
      : {
          version: targetVersion,
          platform: PLATFORM_LABELS[platform]
        },
    project: {
      name: projectName,
      slug: location.slug,
      namespace: location.namespace,
      url: `https://hangar.papermc.io/${encodeURIComponent(location.namespace)}/${encodeURIComponent(location.slug)}`
    },
    versions: sortNewestFirst(compatible, "createdAt").map((version) => {
      const download = version.downloads?.[platform];
      const downloadUrl = trustedDownloadUrl(download?.downloadUrl, "hangar");
      const fileName = download?.fileInfo?.name;
      const integrity = sanitizeIntegrity({
        algorithm: "sha256",
        value: download?.fileInfo?.sha256Hash
      });
      const hasJar = downloadUrl && /\.jar$/i.test(fileName || "");
      return {
        version: version.name || version.version || t("noVersionName"),
        name: version.description || "",
        date: version.createdAt || "",
        url: `https://hangar.papermc.io/${encodeURIComponent(location.namespace)}/${encodeURIComponent(location.slug)}/versions/${encodeURIComponent(version.name || "")}`,
        ...(hasJar
          ? {
              downloadUrl,
              fileName,
              ...(integrity ? { integrity } : {})
            }
          : {})
      };
    }),
    suggestions: []
  };
}

async function mapWithLimit(items, limit, mapper) {
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      await mapper(items[index], index);
    }
  });
  await Promise.all(workers);
}

function createProviderError(error) {
  return {
    status: "error",
    messageKey: "requestFailed",
    errorDetail:
      error instanceof Error
        ? localizedApiError(error.message)
        : t("unknownProviderError"),
    versions: [],
    suggestions: []
  };
}

function createProviderResult(result) {
  return result.status === "fulfilled"
    ? result.value
    : createProviderError(result.reason);
}

function providerMessage(provider) {
  if (!provider) return t("noDetails");
  if (provider.messageKey) {
    const params = provider.messageParams || {};
    if (provider.messageKey === "hangarDeclaredSupport") {
      return t(provider.messageKey, {
        ...params,
        platform: PLATFORM_LABELS[elements.platform.value]
      });
    }
    if (provider.messageKey === "requestFailed") {
      return `${t("requestFailed")}: ${provider.errorDetail || provider.message || t("unknownProviderError")}`;
    }
    return t(provider.messageKey, params);
  }
  return provider.message || t("noDetails");
}

function resultKind(result) {
  if (PROVIDERS.some(([key]) => result[key]?.status === "ready")) {
    return "compatible";
  }
  if (PROVIDERS.every(([key]) => result[key]?.status === "error")) {
    return "errors";
  }
  return "missing";
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function trustedExternalUrl(value) {
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      ["modrinth.com", "hangar.papermc.io"].includes(url.hostname)
    ) {
      return url.href;
    }
  } catch {
    return "";
  }
  return "";
}

function trustedDownloadUrl(value, source) {
  const allowedHosts = {
    modrinth: "cdn.modrinth.com",
    hangar: "hangarcdn.papermc.io"
  };
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      url.hostname === allowedHosts[source] &&
      !url.port &&
      !url.username &&
      !url.password &&
      /\.jar$/i.test(url.pathname)
    ) {
      return url.href;
    }
  } catch {
    return "";
  }
  return "";
}

function sanitizeIntegrity(value) {
  const lengths = { sha1: 40, sha256: 64, sha512: 128 };
  const algorithm = value?.algorithm;
  const digest = String(value?.value || "").toLowerCase();
  return Object.hasOwn(lengths, algorithm) &&
    digest.length === lengths[algorithm] &&
    /^[a-f0-9]+$/.test(digest)
    ? { algorithm, value: digest }
    : undefined;
}

function externalLinkMarkup(url, label) {
  const href = trustedExternalUrl(url);
  return href
    ? `<a href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`
    : `<span>${escapeHtml(label)}</span>`;
}

function providerMarkup(provider, label) {
  const name = provider.project?.name;
  const project = name
    ? externalLinkMarkup(provider.project.url, name)
    : `<span>${provider.status === "error" ? t("queryError") : t("noExactMatch")}</span>`;
  const version = provider.versions?.[0]?.version;
  const details = provider.status === "error"
    ? `<span class="result-status is-error"><i class="status-dot"></i>${escapeHtml(providerMessage(provider))}</span>`
    : `<span class="result-status ${provider.status === "ready" ? "is-compatible" : "is-missing"}"><i class="status-dot"></i>${escapeHtml(version ? t("compatibleLabel", { version }) : providerMessage(provider))}</span>`;
  return `<div class="provider-cell"><strong>${label}</strong>${project}${details}</div>`;
}

function providerDetailsMarkup(provider, label) {
  const versions = provider.versions || [];
  const suggestions = provider.suggestions || [];
  let content = `<p>${escapeHtml(providerMessage(provider))}</p>`;
  if (versions.length) {
    content = `<ul>${versions.map((version) => {
      const date = version.date ? ` — ${escapeHtml(formatDate(version.date))}` : "";
      return `<li>${externalLinkMarkup(version.url, version.version)}${date}${version.name ? `: ${escapeHtml(version.name)}` : ""}</li>`;
    }).join("")}</ul>`;
  } else if (suggestions.length) {
    content += `<p>${escapeHtml(t("candidatesToReview"))}</p><ul>${suggestions.map((suggestion) => `<li>${externalLinkMarkup(suggestion.url, suggestion.name)}</li>`).join("")}</ul>`;
  }
  return `<div class="detail-provider"><h3>${label}</h3>${content}</div>`;
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat(state.locale, { dateStyle: "medium" }).format(date);
}

function renderSummary() {
  const total = state.results.length;
  const compatible = state.results.filter((result) => resultKind(result) === "compatible").length;
  const missing = state.results.filter((result) => resultKind(result) === "missing").length;
  const errors = state.results.filter((result) => resultKind(result) === "errors").length;
  elements.summary.innerHTML = [
    ["compatible", t("compatibleSummary"), compatible],
    ["missing", t("missingSummary"), missing],
    ["errors", t("errorsSummary"), errors]
  ].map(([, label, count]) => `<div class="summary-card"><strong>${count}</strong><span>${label}</span></div>`).join("");
  const count = total === 1 ? t("pluginCountSingle", { count: total }) : t("pluginCountPlural", { count: total });
  elements.resultsDescription.textContent = t("targetSummary", {
    count,
    version: elements.version.value,
    platform: PLATFORM_LABELS[elements.platform.value]
  });
}

function renderResults() {
  const visible = state.results.filter(
    (result) => state.filter === "all" || resultKind(result) === state.filter
  );
  elements.visibleCount.textContent = t("visibleCount", {
    visible: visible.length,
    total: state.results.length
  });
  elements.results.innerHTML = "";
  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "empty-results";
    empty.textContent = t("emptyFilter");
    elements.results.append(empty);
    return;
  }
  elements.results.innerHTML = visible.map((result, index) => `
    <article class="result-card">
      <div class="result-main">
        <div class="plugin-name">${escapeHtml(result.name)}</div>
        ${PROVIDERS.map(([key, label]) => providerMarkup(result[key], label)).join("")}
        <button class="details-toggle" type="button" aria-expanded="false" aria-controls="details-${index}" data-details="${index}">${escapeHtml(t("details"))}</button>
      </div>
      <div id="details-${index}" class="result-details" hidden>
        <div class="detail-grid">
          ${PROVIDERS.map(([key, label]) => providerDetailsMarkup(result[key], label)).join("")}
        </div>
      </div>
    </article>
  `).join("");
  elements.results.querySelectorAll("[data-details]").forEach((button) => {
    button.addEventListener("click", () => {
      const details = elements.results.querySelector(`#details-${button.dataset.details}`);
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.textContent = expanded ? t("details") : t("hideDetails");
      details.hidden = expanded;
    });
  });
}

function getDownloadSelection() {
  const items = [];
  const missing = [];
  for (const result of state.results) {
    let selected = null;
    for (const [source] of PROVIDERS) {
      const provider = result[source];
      if (provider?.status !== "ready") continue;
      selected = (provider.versions || []).find((version) => {
        return (
          trustedDownloadUrl(version.downloadUrl, source) &&
          /\.jar$/i.test(version.fileName || "")
        );
      });
      if (selected) {
        items.push({
          plugin: result.name,
          source,
          version: selected.version,
          fileName: selected.fileName,
          ...(selected.integrity ? { integrity: selected.integrity } : {}),
          url: selected.downloadUrl
        });
        break;
      }
    }
    if (!selected) {
      const hasCatalogError = PROVIDERS.some(
        ([source]) => result[source]?.status === "error"
      );
      missing.push({
        plugin: result.name,
        reason: resultKind(result) === "compatible"
          ? t("compatibleJarUnavailable")
          : hasCatalogError
            ? t("catalogLookupFailed")
            : t("noCompatibleJar")
      });
    }
  }
  return { items, missing };
}

function renderAllResults() {
  renderSummary();
  renderResults();
  elements.resultsSection.hidden = false;
  elements.exportCsv.disabled = state.results.length === 0;
  elements.exportJson.disabled = state.results.length === 0;
  elements.downloadZip.disabled =
    state.results.length === 0 || state.scanning || state.downloadingZip;
}

function setFilter(filter) {
  state.filter = filter;
  elements.filters.querySelectorAll("[data-filter]").forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderResults();
}

async function runCheck() {
  if (state.scanning || state.plugins.length === 0 || !elements.version.value) return;
  state.scanning = true;
  state.results = [];
  state.filter = "all";
  elements.resultsSection.hidden = false;
  elements.results.replaceChildren();
  elements.summary.replaceChildren();
  elements.exportCsv.disabled = true;
  elements.exportJson.disabled = true;
  elements.activity.hidden = false;
  elements.checkButton.innerHTML = `${t("checkingButton")} <span aria-hidden="true">…</span>`;
  updateCheckButton();
  const names = [...state.plugins];
  const targetVersion = elements.version.value;
  const platform = elements.platform.value;
  state.completed = 0;
  state.total = names.length;
  updateProgress();
  elements.resultsDescription.textContent = t("checkingCatalogs");

  try {
    await mapWithLimit(names, 3, async (name) => {
      const [modrinthResult, hangarResult] = await Promise.allSettled([
        checkModrinth(name, targetVersion, platform),
        checkHangar(name, targetVersion, platform)
      ]);
      state.results.push({
        name,
        modrinth: createProviderResult(modrinthResult),
        hangar: createProviderResult(hangarResult)
      });
      state.completed += 1;
      updateProgress();
      renderAllResults();
    });
  } finally {
    const order = new Map(names.map((name, index) => [name, index]));
    state.results.sort((a, b) => order.get(a.name) - order.get(b.name));
    state.scanning = false;
    elements.activity.hidden = true;
    elements.checkButton.innerHTML = `${t("checkCompatibility")} <span aria-hidden="true">→</span>`;
    updateCheckButton();
    renderAllResults();
    const compatibleCount = state.results.filter((result) => resultKind(result) === "compatible").length;
    setAnnouncement(t("finishedCheck", {
      compatible: compatibleCount,
      total: state.results.length
    }));
  }
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function exportZip() {
  if (!state.results.length || state.scanning || state.downloadingZip) return;
  state.downloadingZip = true;
  elements.downloadZip.disabled = true;
  elements.downloadZip.textContent = t("preparingZip");
  setAnnouncement(t("zipPreparing"));
  try {
    const response = await fetch("/api/downloads.zip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...getDownloadSelection(),
        minecraftVersion: elements.version.value,
        platform: elements.platform.value,
        locale: state.locale
      })
    });
    if (!response.ok) {
      const body = await response.text();
      if (response.status === 405) {
        throw new Error(t("zipServerNeedsRestart"));
      }
      let detail = body;
      try {
        const parsed = JSON.parse(body);
        detail = parsed.error || body;
      } catch {
        detail = body;
      }
      throw new Error(t("zipHttpError", {
        status: response.status,
        detail: detail.trim().slice(0, 300) || response.statusText
      }));
    }
    const archive = await response.blob();
    downloadFile("updatemcserver-plugins.zip", archive, "application/zip");
    setAnnouncement(t("zipReady"));
  } catch (error) {
    const message = t("zipFailed", {
      error: error instanceof Error ? error.message : t("unknownProviderError")
    });
    setAnnouncement(message);
    window.alert(message);
  } finally {
    state.downloadingZip = false;
    elements.downloadZip.textContent = t("downloadZip");
    elements.downloadZip.disabled = state.results.length === 0 || state.scanning;
  }
}

function csvCell(value) {
  const text = String(value ?? "");
  const safeText = /^[\t\r=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}

function exportCsv() {
  const rows = [
    [
      t("csvPlugin"),
      t("csvMinecraft"),
      t("csvPlatform"),
      t("csvStatus"),
      t("csvModrinth"),
      t("csvModrinthVersions"),
      t("csvHangar"),
      t("csvHangarVersions")
    ],
    ...state.results.map((result) => [
      result.name,
      elements.version.value,
      PLATFORM_LABELS[elements.platform.value],
      resultKind(result) === "compatible" ? t("statusCompatible") : resultKind(result) === "errors" ? t("statusError") : t("statusMissing"),
      result.modrinth.project?.name || providerMessage(result.modrinth),
      result.modrinth.versions.map((version) => version.version).join("; "),
      result.hangar.project?.name || providerMessage(result.hangar),
      result.hangar.versions.map((version) => version.version).join("; ")
    ])
  ];
  downloadFile(
    "updatemcserver-results.csv",
    `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}`,
    "text/csv;charset=utf-8"
  );
}

function exportSession() {
  const session = {
    schemaVersion: 1,
    application: "UpdateMCserver",
    exportedAt: new Date().toISOString(),
    minecraftVersion: elements.version.value,
    platform: elements.platform.value,
    plugins: state.plugins,
    results: state.results
  };
  downloadFile(
    "updatemcserver-session.json",
    JSON.stringify(session, null, 2),
    "application/json"
  );
}

function sanitizeProvider(provider, source) {
  let validStatus = ["ready", "missing", "error"].includes(provider?.status)
    ? provider.status
    : "missing";
  const versions = Array.isArray(provider?.versions)
    ? provider.versions.slice(0, 100).map((version) => {
        const downloadUrl = trustedDownloadUrl(version?.downloadUrl, source);
        const integrity = sanitizeIntegrity(version?.integrity);
        return {
          version: String(version?.version || "").slice(0, 200),
          name: String(version?.name || "").slice(0, 500),
          date: String(version?.date || "").slice(0, 100),
          url: String(version?.url || "").slice(0, 1000),
          ...(downloadUrl && /\.jar$/i.test(version?.fileName || "")
            ? {
                downloadUrl,
                fileName: String(version.fileName).slice(0, 200),
                ...(integrity ? { integrity } : {})
              }
            : {})
        };
      })
    : [];
  const suggestions = Array.isArray(provider?.suggestions)
    ? provider.suggestions.slice(0, 3).map((suggestion) => ({
        name: String(suggestion?.name || "").slice(0, 200),
        url: String(suggestion?.url || "").slice(0, 1000)
      }))
    : [];
  const project = provider?.project && typeof provider.project === "object"
    ? {
        name: String(provider.project.name || "").slice(0, 200),
        slug: String(provider.project.slug || "").slice(0, 200),
        namespace: String(provider.project.namespace || "").slice(0, 200),
        url: String(provider.project.url || "").slice(0, 1000)
      }
    : undefined;
  if (validStatus === "ready" && versions.length === 0 && !project) {
    validStatus = "missing";
  }
  return {
    status: validStatus,
    message: String(provider?.message || t("sessionImported")).slice(0, 1000),
    ...(typeof provider?.messageKey === "string" ? { messageKey: provider.messageKey } : {}),
    ...(provider?.messageParams && typeof provider.messageParams === "object"
      ? { messageParams: provider.messageParams }
      : {}),
    ...(typeof provider?.errorDetail === "string"
      ? { errorDetail: provider.errorDetail.slice(0, 1000) }
      : {}),
    ...(project ? { project } : {}),
    versions,
    suggestions
  };
}

function restoreSession(session) {
  if (
    !session ||
    session.schemaVersion !== 1 ||
    !Array.isArray(session.plugins) ||
    typeof session.minecraftVersion !== "string" ||
    !Object.hasOwn(PLATFORM_LABELS, session.platform)
  ) {
    throw new Error(t("invalidSession"));
  }
  const plugins = parsePluginNames(session.plugins.filter((name) => typeof name === "string").join("\n"));
  if (plugins.length === 0) {
    throw new Error(t("sessionNoPlugins"));
  }
  state.plugins = plugins;
  elements.pluginList.value = plugins.join("\n");
  updatePluginInput(elements.pluginList.value);
  elements.platform.value = session.platform;
  elements.version.value = session.minecraftVersion;
  state.importedVersion = session.minecraftVersion;
  if (![...elements.version.options].some((option) => option.value === session.minecraftVersion)) {
    elements.version.add(new Option(`${session.minecraftVersion} ${t("importedVersion")}`, session.minecraftVersion));
    elements.version.value = session.minecraftVersion;
  }
  state.results = Array.isArray(session.results)
    ? session.results.slice(0, plugins.length).map((result, index) => ({
        name: plugins[index] || String(result?.name || "Plugin").slice(0, 200),
        modrinth: sanitizeProvider(result?.modrinth, "modrinth"),
        hangar: sanitizeProvider(result?.hangar, "hangar")
      }))
    : [];
  state.filter = "all";
  setFilter("all");
  if (state.results.length) {
    renderAllResults();
    setAnnouncement(t("importedSessionResults", { count: state.results.length }));
  } else {
    elements.resultsSection.hidden = true;
    setAnnouncement(t("importedSessionPlugins", { count: plugins.length }));
  }
  updateCheckButton();
}

async function readPluginFiles(files) {
  const entries = Array.from(files);
  if (!entries.length) return;
  try {
    const chunks = await Promise.all(entries.map(async (file) => {
      if (file.name.toLowerCase().endsWith(".jar")) {
        return file.name;
      }
      return file.text();
    }));
    const combined = [elements.pluginList.value, ...chunks].filter(Boolean).join("\n");
    elements.pluginList.value = combined;
    updatePluginInput(combined);
    setAnnouncement(t("filesLoaded", { count: state.plugins.length }));
  } catch (error) {
    const message = t("readFilesFailed", { error: error.message });
    setAnnouncement(message);
    window.alert(message);
  }
}

elements.pluginList.addEventListener("input", () => updatePluginInput(elements.pluginList.value));
elements.version.addEventListener("change", () => {
  if (elements.version.value !== state.importedVersion) state.importedVersion = "";
  updateCheckButton();
});
elements.platform.addEventListener("change", updateCheckButton);
elements.includeSnapshots.addEventListener("change", () => {
  renderVersionOptions();
  updateCheckButton();
});
elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  runCheck();
});
elements.pluginFiles.addEventListener("change", () => {
  readPluginFiles(elements.pluginFiles.files);
  elements.pluginFiles.value = "";
});

for (const eventName of ["dragenter", "dragover"]) {
  elements.dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    elements.dropZone.classList.add("is-dragging");
  });
}
for (const eventName of ["dragleave", "drop"]) {
  elements.dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    elements.dropZone.classList.remove("is-dragging");
  });
}
elements.dropZone.addEventListener("drop", (event) => {
  readPluginFiles(event.dataTransfer.files);
});

elements.filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (button) setFilter(button.dataset.filter);
});
elements.exportCsv.addEventListener("click", exportCsv);
elements.exportJson.addEventListener("click", exportSession);
elements.downloadZip.addEventListener("click", exportZip);
elements.importSessionButton.addEventListener("click", () => elements.sessionFile.click());
elements.sessionFile.addEventListener("change", async () => {
  const [file] = elements.sessionFile.files;
  elements.sessionFile.value = "";
  if (!file) return;
  try {
    restoreSession(JSON.parse(await file.text()));
  } catch (error) {
    const message = t("importFailed", { error: error.message });
    setAnnouncement(message);
    window.alert(message);
  }
});

elements.languageOptions.forEach((option) => {
  option.addEventListener("click", () => {
    elements.languagePicker.open = false;
    applyLanguage(option.dataset.language);
    elements.languageMenuButton.focus();
  });
});
elements.themeToggle.addEventListener("click", toggleTheme);
initializeTheme();
applyLanguage();
loadVersions();
