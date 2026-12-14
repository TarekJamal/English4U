/* ==========================================================================
   Lingua — UI Kit
   أدوات واجهة مشتركة: Toast، Bottom Sheet، تأكيد، Ripple، Reveal، Confetti
   ========================================================================== */

import { icon } from "../icons.js";
import { prefs } from "./store.js";

/* ------------------------------ أدوات DOM ------------------------------ */

/** إنشاء عنصر بسرعة */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else if (k === "text") el.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === "dataset") Object.assign(el.dataset, v);
    else el.setAttribute(k, v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

/** تهريب HTML لمنع الحقن */
export function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ------------------------------ Haptics ------------------------------ */
export function haptic(pattern = 12) {
  if (!prefs.get("haptics")) return;
  if (navigator.vibrate) {
    try {
      navigator.vibrate(pattern);
    } catch {}
  }
}

/* ------------------------------ Toast ------------------------------ */
let toastTimer = null;

export function toast(message, type = "info", ms = 2600) {
  const host = document.getElementById("toasts");
  if (!host) return;
  // حد أقصى 3 رسائل
  while (host.children.length >= 3) host.firstElementChild.remove();

  const icons = { ok: "check", err: "x", info: "sparkles" };
  const el = h(
    "div",
    { class: `toast toast--${type}`, role: "status", "aria-live": "polite" },
    h("span", { html: icon(icons[type] || "sparkles") }),
    h("span", { text: message })
  );
  host.append(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add("is-out");
    el.addEventListener("animationend", () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 400);
  }, ms);
  return el;
}

/* ------------------------------ Bottom Sheet ------------------------------ */
/**
 * يفتح لوحة سفلية.
 * @returns {Promise<any>} قيمة زر تم اختياره أو null
 */
export function openSheet({ title, body = "", content = null, actions = [], dismissible = true }) {
  return new Promise((resolve) => {
    const backdrop = h("div", { class: "backdrop" });
    const sheet = h("div", {
      class: "sheet",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title || "Sheet",
    });
    sheet.append(h("div", { class: "sheet__grip" }));

    if (title) sheet.append(h("h2", { class: "sheet__title", text: title }));
    if (body) sheet.append(h("p", { class: "sheet__body", text: body }));
    if (content) {
      const wrap = h("div", { class: "sheet__content" });
      wrap.append(content);
      sheet.append(wrap);
    }

    let closed = false;
    const close = (value) => {
      if (closed) return;
      closed = true;
      sheet.classList.add("is-out");
      backdrop.classList.add("is-out");
      document.removeEventListener("keydown", onKey);
      setTimeout(() => {
        sheet.remove();
        backdrop.remove();
      }, 240);
      resolve(value);
    };

    const onKey = (e) => {
      if (e.key === "Escape" && dismissible) close(null);
      if (e.key === "Tab") {
        // حصر التركيز داخل اللوحة
        const focusables = sheet.querySelectorAll("button, [href], input, textarea, select, [tabindex]:not([tabindex='-1'])");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    if (actions.length) {
      const row = h("div", { class: "sheet__actions" });
      actions.forEach((a) => {
        const btn = h("button", {
          class: `btn ${a.variant === "primary" ? "" : a.variant === "danger" ? "btn--danger" : "btn--ghost"}`,
          text: a.label,
          onClick: () => close(a.value),
        });
        row.append(btn);
      });
      sheet.append(row);
    }

    if (dismissible) {
      backdrop.addEventListener("click", () => close(null));
      // سحب للأسفل للإغلاق
      let startY = null;
      sheet.addEventListener("touchstart", (e) => (startY = e.touches[0].clientY), { passive: true });
      sheet.addEventListener(
        "touchend",
        (e) => {
          if (startY == null) return;
          const dy = e.changedTouches[0].clientY - startY;
          if (dy > 90 && sheet.scrollTop <= 0) close(null);
          startY = null;
        },
        { passive: true }
      );
    }

    document.body.append(backdrop, sheet);
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => {
      const f = sheet.querySelector("button, input, [href]");
      if (f) f.focus({ preventScroll: true });
    });
  });
}

/** تأكيد سريع */
export function confirmSheet({ title, body, ok = "تأكيد", cancel = "إلغاء", danger = false }) {
  return openSheet({
    title,
    body,
    actions: [
      { label: cancel, value: false, variant: "ghost" },
      { label: ok, value: true, variant: danger ? "danger" : "primary" },
    ],
  });
}

/* ------------------------------ Ripple ------------------------------ */
function attachRipple(e) {
  const target = e.target.closest(".btn, .icon-btn, .ripple-host");
  if (!target || target.disabled) return;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.1;
  const span = document.createElement("span");
  span.className = "ripple";
  span.style.width = span.style.height = `${size}px`;
  const x = (e.clientX || rect.left + rect.width / 2) - rect.left;
  const y = (e.clientY || rect.top + rect.height / 2) - rect.top;
  span.style.left = `${x}px`;
  span.style.top = `${y}px`;
  if (!target.classList.contains("ripple-host")) {
    const prevPos = getComputedStyle(target).position;
    if (prevPos === "static") target.style.position = "relative";
    target.style.overflow = "hidden";
    target.classList.add("ripple-host");
  }
  target.append(span);
  span.addEventListener("animationend", () => span.remove(), { once: true });
}

export function initRipples() {
  document.addEventListener("pointerdown", attachRipple, { passive: true });
}

/* ------------------------------ Reveal on scroll ------------------------------ */
let revealObserver = null;
let revealFired = false;
let revealSafety = null;

export function observeReveals(root = document) {
  if (!("IntersectionObserver" in window)) {
    root.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        revealFired = true;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
  }
  root.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));

  // شبكة أمان: بعض البيئات (نافذة مخفية/تبويب خامل) لا تُطلق IntersectionObserver
  // أبداً — في هذه الحالة نُظهر المحتوى بدل أن يبقى مخفياً.
  clearTimeout(revealSafety);
  revealSafety = setTimeout(() => {
    if (revealFired) return;
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));
  }, 700);
}

/* ------------------------------ Confetti ------------------------------ */
const CONFETTI_COLORS = ["#2563eb", "#f59e0b", "#10b981", "#f43f5e", "#8b5cf6", "#38bdf8"];

/** رشّة احتفال DOM خفيفة (بدون canvas/markup ثقيل) */
export function confetti(originEl, count = 26) {
  if (document.documentElement.dataset.motion === "reduced") return;
  const rect = originEl?.getBoundingClientRect?.();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:200;overflow:hidden";

  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 150;
    const size = 5 + Math.random() * 7;
    p.style.cssText = `
      position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size * 0.62}px;
      background:${CONFETTI_COLORS[i % CONFETTI_COLORS.length]};
      border-radius:${Math.random() > 0.5 ? "2px" : "50%"};
      --cx:${Math.cos(angle) * dist}px;--cy:${Math.sin(angle) * dist + 130}px;
      --cr:${Math.random() * 720 - 360}deg;
      animation:confetti-fall ${700 + Math.random() * 600}ms cubic-bezier(.2,.7,.4,1) forwards;
      animation-delay:${Math.random() * 90}ms;will-change:transform,opacity;
    `;
    layer.append(p);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 1700);
}

/* ------------------------------ عدّاد أرقام ------------------------------ */
export function countUp(el, to, duration = 900, format = (n) => Math.round(n)) {
  const from = 0;
  const reduced = document.documentElement.dataset.motion === "reduced";
  let settled = false;
  const finish = () => {
    settled = true;
    el.textContent = format(to);
  };
  if (reduced) {
    finish();
    return;
  }
  const start = performance.now();
  function frame(now) {
    if (settled) return;
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = format(from + (to - from) * eased);
    if (p < 1) requestAnimationFrame(frame);
    else finish();
  }
  requestAnimationFrame(frame);
  // شبكة أمان: لو توقفت إطارات الرسم (تبويب خامل) نثبّت القيمة النهائية
  setTimeout(() => {
    if (!settled) finish();
  }, duration + 120);
}

/* ------------------------------ حالات نجاح/خطأ ------------------------------ */
export function flashOk(el) {
  el.classList.remove("anim-pulse-ok");
  void el.offsetWidth;
  el.classList.add("anim-pulse-ok");
  confetti(el, 18);
}

export function flashErr(el) {
  el.classList.remove("anim-shake");
  void el.offsetWidth;
  el.classList.add("anim-shake");
  haptic([18, 40, 18]);
}

/* ------------------------------ Skeleton ------------------------------ */
export function skeletonList(n = 3) {
  return `<div class="stack" style="--gap:12px">${Array.from({ length: n })
    .map(
      () => `<div class="card card--pad" style="display:grid;gap:10px">
        <div class="skeleton skeleton--title"></div>
        <div class="skeleton skeleton--line" style="width:90%"></div>
        <div class="skeleton skeleton--line" style="width:64%"></div>
      </div>`
    )
    .join("")}</div>`;
}
