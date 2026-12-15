/* ==========================================================================
   Lingua — Service Worker
   استراتيجيات الكاش:
   • التنقل (HTML)      → Cache First  (قشرة التطبيق) ثم الشبكة ثم offline.html
   • الأصول الثابتة     → Stale-While-Revalidate
   • بيانات JSON        → Network First ثم الكاش
   • الخطوط و CDN       → Stale-While-Revalidate
   ========================================================================== */

const VERSION = "lingua-v1.2.24";
const SHELL_CACHE = `${VERSION}-shell`;
const ASSET_CACHE = `${VERSION}-assets`;
const DATA_CACHE = `${VERSION}-data`;
const FONT_CACHE = `${VERSION}-fonts`;

/** قشرة التطبيق: لا تعمل الواجهة بدونها */
const SHELL = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.json",
  "./css/theme.css",
  "./css/components.css",
  "./css/animations.css",
  "./css/home.css",
  "./css/units.css",
  "./css/unit.css",
  "./css/animation-stage.css",
  "./css/explain.css",
  "./css/practice.css",
  "./css/cards.css",
  "./css/stats.css",
  "./css/settings.css",
  "./css/search.css",
  "./css/profile.css",
  "./js/app.js",
  "./js/icons.js",
  "./js/core/store.js",
  "./js/core/i18n.js",
  "./js/core/theme.js",
  "./js/core/db.js",
  "./js/core/ui.js",
  "./js/core/router.js",
  "./js/core/speech.js",
  "./js/features/content.js",
  "./js/features/progress.js",
  "./js/features/gamification.js",
  "./js/features/srs.js",
  "./js/features/explain.js",
  "./js/features/explain-data.js",
  "./js/animations/scenes.js",
  "./js/animations/player.js",
  "./js/screens/onboarding.js",
  "./js/screens/home.js",
  "./js/screens/units.js",
  "./js/screens/unit.js",
  "./js/screens/practice.js",
  "./js/screens/results.js",
  "./js/screens/placement.js",
  "./js/screens/cards.js",
  "./js/screens/stats.js",
  "./js/screens/settings.js",
  "./js/screens/search.js",
  "./js/screens/profile.js",
  "./js/screens/placeholder.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
];

/** بيانات المحتوى: تُخزّن عند أول طلب (المرحلة 2 تضيف الملفات) */
const DATA_FILES = ["./data/units.json", "./data/sections.json", "./data/placement.json"];

/* ------------------------------ التثبيت ------------------------------ */
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL_CACHE);
      // نضيف كل ملف على حدة حتى لا يُفشل ملف واحد التثبيت كله
      await Promise.allSettled(SHELL.map((url) => shell.add(new Request(url, { cache: "reload" }))));

      // محاولة تحميل البيانات مسبقاً (تفشل بهدوء لو غير موجودة أو ليست JSON)
      const data = await caches.open(DATA_CACHE);
      await Promise.allSettled(
        DATA_FILES.map(async (url) => {
          const res = await fetch(new Request(url, { cache: "reload" }));
          const type = res.headers.get("content-type") || "";
          if (res.ok && type.includes("json")) await data.put(url, res);
        })
      );

      await self.skipWaiting();
    })()
  );
});

/* ------------------------------ التفعيل ------------------------------ */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)));
      if (self.registration.navigationPreload) {
        try {
          await self.registration.navigationPreload.disable();
        } catch {}
      }
      await self.clients.claim();
    })()
  );
});

/* ------------------------------ أدوات ------------------------------ */
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone());
    return res;
  } catch (err) {
    return hit || Response.error();
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request, { ignoreSearch: false });
  const network = fetch(request)
    .then((res) => {
      if (res && (res.ok || res.type === "opaque")) cache.put(request, res.clone());
      return res;
    })
    .catch(() => null);
  return hit || (await network) || Response.error();
}

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = () => cache.match(request, { ignoreSearch: true });
  try {
    const res = await fetch(request);
    const type = res.headers.get("content-type") || "";
    if (res.ok && type.includes("json")) {
      cache.put(request, res.clone());
      return res;
    }
    // خطأ من الشبكة أو وسيط: نُفضّل النسخة المخزّنة
    const hit = await cached();
    if (hit) return hit;
    return res;
  } catch (err) {
    const hit = await cached();
    if (hit) return hit;
    // لا نُعيد صفحة HTML مكان بيانات JSON
    return new Response(JSON.stringify({ error: "offline", url: request.url }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }
}

/* ------------------------------ الاعتراض ------------------------------ */
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // 1) التنقل بين الصفحات: الشبكة أولاً حتى تصل تحديثات الـ HTML، ثم الكاش
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        try {
          const res = await fetch(request);
          const isAppShell = url.pathname === "/" || url.pathname.endsWith("/index.html");
          if (res && res.ok) {
            if (isAppShell) cache.put("./index.html", res.clone());
            return res;
          }
          // استجابة خطأ من الشبكة/الوسيط: لا نُضيّع القشرة المخزّنة
          const cached = await cache.match("./index.html", { ignoreSearch: true });
          if (cached) return cached;
          return res;
        } catch {
          const hit = await cache.match("./index.html", { ignoreSearch: true });
          if (hit) return hit;
          const off = await caches.match("./offline.html");
          return off || new Response("<h1>Offline</h1>", { headers: { "Content-Type": "text/html" } });
        }
      })()
    );
    return;
  }

  // 2) بيانات التطبيق
  if (url.pathname.includes("/data/") && url.pathname.endsWith(".json")) {
    event.respondWith(networkFirst(request, DATA_CACHE));
    return;
  }

  // 3) أصول محلية (css/js/icons/images/fonts)
  if (url.origin === self.location.origin) {
    if (/\.(?:css|js|mjs|svg|png|jpg|jpeg|webp|ico|woff2?)$/.test(url.pathname)) {
      event.respondWith(staleWhileRevalidate(request, ASSET_CACHE));
      return;
    }
    event.respondWith(cacheFirst(request, SHELL_CACHE));
    return;
  }

  // 4) الخطوط وTailwind وDexie من CDN
  if (/fonts\.(googleapis|gstatic)\.com|cdn\.tailwindcss\.com|cdn\.jsdelivr\.net/.test(url.hostname)) {
    event.respondWith(staleWhileRevalidate(request, FONT_CACHE));
    return;
  }

  // 5) الباقي: الشبكة كما هي
});

/* ------------------------------ رسائل من الصفحة ------------------------------ */
self.addEventListener("message", (event) => {
  const msg = event.data || {};
  if (msg.type === "SKIP_WAITING") self.skipWaiting();
  if (msg.type === "VERSION") {
    event.source?.postMessage({ type: "VERSION", version: VERSION });
  }
});

/* ------------------------------ إشعارات ------------------------------ */
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ("focus" in c) return c.focus();
      }
      return self.clients.openWindow("./index.html");
    })
  );
});
