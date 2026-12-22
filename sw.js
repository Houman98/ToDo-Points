// نام حافظه. هر وقت فایل‌های اپ رو عوض کردی، شمارهٔ نسخه رو بالا ببر (v1 ← v2)
const CACHE = "todo-points-v10";

// فایل‌هایی که موقع اولین باز شدن ذخیره می‌شن تا اپ آفلاین هم باز بشه
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-maskable.svg"
];

// ۱) نصب: فایل‌ها رو توی حافظه بریز
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

// ۲) فعال شدن: حافظهٔ نسخه‌های قدیمی رو پاک کن
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// ۳) هر درخواست: اول از حافظه جواب بده (سریع و آفلاین)، و پشت صحنه نسخهٔ تازه رو بگیر
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return; // چیزهای دیگه رو دست نزن

  e.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(req, { ignoreSearch: true }).then(cached => {
        const network = fetch(req)
          .then(res => {
            if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached || (req.mode === "navigate" ? cache.match("./index.html") : Response.error()));
        e.waitUntil(network.catch(() => {}));
        return cached || network;
      })
    )
  );
});
