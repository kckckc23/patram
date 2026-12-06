/*
 * Patram PDF service worker — makes "works offline once loaded" a real promise.
 *
 * Shell files (same-origin): network-first, cache fallback — updates land on
 * the next visit, offline still works. Engine assets (versioned CDN URLs and
 * the font pack): cache-first — immutable, downloaded once. Only cors/basic
 * responses are stored (opaque responses are quota-padded and unusable under
 * a future cross-origin-isolated deployment).
 */
const VERSION = "patram-sw-v15";
const CORE = [
  "./", "./index.html", "./styles.css", "./favicon.svg",
  "./manifest.webmanifest",
  "./worker.js", "./qpdf-worker.js", "./pdf_tools.py", "./fonts/manifest.json",
  "./patchnotes.json",
  "./js/app.js", "./js/bridge.js", "./js/dom.js", "./js/icons.js",
  "./js/notes.js", "./js/registry.js", "./js/router.js", "./js/workspace.js",
  "./js/tools/assemble.js", "./js/tools/convert.js", "./js/tools/extract.js",
  "./js/tools/from-pdf.js", "./js/tools/image-place.js", "./js/tools/ocr.js",
  "./js/tools/optimize.js", "./js/tools/organize.js", "./js/tools/pdf-images.js",
  "./js/tools/pdf2ppt.js", "./js/tools/protect.js", "./js/tools/qpdf-tools.js",
  "./js/tools/split.js", "./js/tools/to-pdf.js",
  "./merge-pdf.html",
  "./split-pdf.html",
  "./delete-pdf-pages.html",
  "./organize-pdf.html",
  "./stamp-pdf.html",
  "./add-image-to-pdf.html",
  "./compress-pdf.html",
  "./linearize-pdf.html",
  "./protect-pdf.html",
  "./unlock-pdf.html",
  "./repair-pdf.html",
  "./strip-pdf-metadata.html",
  "./pdf-to-text.html",
  "./ocr-pdf.html",
  "./pdf-to-images.html",
  "./images-to-pdf.html",
  "./text-to-pdf.html",
  "./word-to-pdf.html",
  "./excel-to-pdf.html",
  "./powerpoint-to-pdf.html",
  "./pdf-to-word.html",
  "./pdf-to-excel.html",
  "./pdf-to-powerpoint.html",
  "./privacy.html",
  "./ilovepdf-alternative.html",
];
const ENGINE_HOSTS = new Set([
  "cdn.jsdelivr.net",          // pyodide, pdf.js, tesseract.js, jszip, qpdf, mammoth
  "files.pythonhosted.org",    // wheels fetched by micropip
  "pypi.org",                  // micropip metadata (cached → offline installs)
  "tessdata.projectnaptha.com",// OCR language data
  "fonts.googleapis.com", "fonts.gstatic.com",
]);

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.allSettled(CORE.map((u) => cache.add(u)));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== VERSION) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !ENGINE_HOSTS.has(url.hostname)) return;
  // NEVER intercept cross-origin non-cors loads (importScripts, plain <script>):
  // Chrome rejects SW-served responses for those and the engine boot bricks.
  // Left un-intercepted they behave exactly as before this SW existed.
  if (!sameOrigin && req.mode !== "cors") return;

  // pypi.org/simple/<pkg>/ is a MUTABLE index — cache-first froze every browser
  // on the package versions it resolved on its first visit, so a later code push
  // could meet stale wheels and fail at run time. Network-first keeps it current
  // and still falls back to cache, so offline installs keep working.
  // Wheel URLs on files.pythonhosted.org are content-addressed, so they stay
  // cache-first: immutable by construction.
  const mutableIndex = url.hostname === "pypi.org";
  const isEngineAsset = !mutableIndex && (!sameOrigin || url.pathname.includes("/fonts/"));
  e.respondWith(isEngineAsset ? cacheFirst(req) : networkFirst(req));
});

async function cacheFirst(req) {
  const hit = await caches.match(req.url);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && res.ok && res.type !== "opaque") {
    (await caches.open(VERSION)).put(req.url, res.clone());
  }
  return res;
}

async function networkFirst(req) {
  try {
    const res = await fetch(req);
    if (res && res.ok) (await caches.open(VERSION)).put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await caches.match(req);
    if (hit) return hit;
    if (req.mode === "navigate") {
      const shell = await caches.match("./index.html");
      if (shell) return shell;
    }
    throw err;
  }
}
