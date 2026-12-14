/* ==========================================================================
   Lingua — Router
   تنقّل Hash-based بدون مكتبات + انتقالات صفحات + إدارة التركيز
   ========================================================================== */

const routes = [];
let isNavigating = false;
let currentPath = "/home";

/** تسجيل مسار: pattern مثل "/unit/:id" */
export function route(pattern, handler, meta = {}) {
  const keys = [];
  const regex = new RegExp(
    "^" +
      pattern
        .replace(/\/$/, "")
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/:(\w+)/g, (_, k) => {
          keys.push(k);
          return "([^/]+)";
        }) +
      "/?$"
  );
  routes.push({ pattern, regex, keys, handler, meta });
}

/** المسار الحالي بدون علامة # */
export function currentPathname() {
  const raw = location.hash.replace(/^#/, "") || "/home";
  return raw.startsWith("/") ? raw : `/${raw}`;
}

/** مطابقة المسار بأحد التعريفات */
function match(path) {
  for (const r of routes) {
    const m = path.match(r.regex);
    if (m) {
      const params = {};
      r.keys.forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1])));
      return { route: r, params };
    }
  }
  return null;
}

export function navigate(path, { replace = false } = {}) {
  const target = `#${path.startsWith("/") ? path : `/${path}`}`;
  if (location.hash === target) {
    render();
    return;
  }
  if (replace) history.replaceState(null, "", target);
  else location.hash = target;
}

/** هل المسار الحالي يبدأ بهذا البادئة؟ (لإضاءة التبويب النشط) */
export function isActive(prefix) {
  const path = currentPathname();
  return prefix === "/" ? path === "/home" : path === prefix || path.startsWith(prefix + "/");
}

/* ------------------------------ الرسم ------------------------------ */
async function render() {
  if (isNavigating) return;

  const path = currentPathname();
  const found = match(path);
  const view = document.getElementById("view");
  if (!view) return;

  if (!found) {
    navigate("/home", { replace: true });
    return;
  }

  isNavigating = true;
  currentPath = path;

  // إغلاق أي لوحة مفتوحة عند تغيير الصفحة
  document.querySelectorAll(".sheet, .backdrop").forEach((n) => n.remove());

  // اتجاه حركة الانتقال: +18 في RTL، -18 في LTR
  const dirSign = document.documentElement.dir === "rtl" ? 1 : -1;

  try {
    const result = found.route.handler({ ...found.params, path });
    const node = result instanceof Promise ? await result : result;
    view.innerHTML = "";
    if (node instanceof Node) view.append(node);
    else view.innerHTML = node || "";

    view.dataset.path = path;
    view.focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.dispatchEvent(new CustomEvent("lingua:route", { detail: { path, params: found.params } }));
  } catch (err) {
    console.error("[router] render failed", err);
    view.innerHTML = `<div class="page"><div class="empty">
      <p>تعذّر تحميل هذه الشاشة.</p>
      <button class="btn btn--soft" onclick="location.reload()">إعادة التحميل</button>
    </div></div>`;
  }

  // أنيميشن دخول الصفحة + تحديث التنقل
  updateNav(path);
  view.style.setProperty("--page-dx", `${18 * dirSign}px`);
  view.classList.remove("page-enter");
  void view.offsetWidth;
  view.classList.add("page-enter");
  view.addEventListener("animationend", () => view.classList.remove("page-enter"), { once: true });

  isNavigating = false;
}

/* ------------------------------ التنقل ------------------------------ */
function updateNav(path) {
  const items = [...document.querySelectorAll(".nav-item")];
  let activeIndex = -1;

  items.forEach((item, i) => {
    const base = item.dataset.route;
    const on = base === "/home" ? path === "/home" : path === base || path.startsWith(base + "/");
    item.classList.toggle("is-active", on);
    item.setAttribute("aria-current", on ? "page" : "false");
    if (on) activeIndex = i;
  });

  const pill = document.querySelector(".nav-pill");
  if (pill && activeIndex >= 0 && items[activeIndex]) {
    const el = items[activeIndex];
    const parent = el.parentElement.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const x = rect.left - parent.left + rect.width / 2 - pill.offsetWidth / 2;
    pill.style.transform = `translateX(${x}px)`;
    pill.classList.add("is-on");
  } else if (pill) {
    pill.classList.remove("is-on");
  }

  const topbar = document.querySelector(".topbar");
  if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 6);
}

/* ------------------------------ البدء ------------------------------ */
export function startRouter() {
  window.addEventListener("hashchange", render);
  // تغيير اللغة يعيد رسم الشاشة الحالية بالنصوص الجديدة
  document.addEventListener("lingua:lang", render);
  // إصلاح موضع المؤشر عند تغيير حجم النافذة أو الاتجاه
  window.addEventListener("resize", () => updateNav(currentPath), { passive: true });
  if (!location.hash) history.replaceState(null, "", "#/home");
  render();
}
