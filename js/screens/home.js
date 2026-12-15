/* ==========================================================================
   Lingua — Home Dashboard
   لوحة رئيسية حقيقية: الوحدة التالية، إجمالي التقدّم، هدف اليوم، تقدّم الأقسام
   ========================================================================== */

import { prefs, levelInfo, streakAlive } from "../core/store.js";
import { t, getLang, num, pick } from "../core/i18n.js";
import { icon } from "../icons.js";
import { countUp, esc, observeReveals } from "../core/ui.js";
import { navigate } from "../core/router.js";
import { db } from "../core/db.js";
import { loadContent } from "../features/content.js";
import { progressMap, overallStats, nextUnit, percentFor, weakSummary } from "../features/progress.js";

const COLORS = {
  blue: "var(--primary)",
  violet: "var(--violet)",
  amber: "var(--accent-strong)",
  green: "var(--success)",
};

export function homeScreen() {
  const el = document.createElement("div");
  el.className = "page";

  const hour = new Date().getHours();
  const greet =
    hour < 12 ? "home.greeting.morning" : hour < 18 ? "home.greeting.afternoon" : "home.greeting.evening";
  const streak = prefs.get("streak") || { count: 0, best: 0 };
  const alive = streakAlive();

  el.innerHTML = `
    <header class="home-head">
      <div>
        <p class="home-head__hello">${t(greet)} 👋</p>
        <h1>${t("app.tagline")}</h1>
      </div>
      <a class="avatar" href="#/profile" aria-label="${t("nav.profile")}">
        <span>${getLang() === "ar" ? "ط" : "L"}</span>
      </a>
    </header>

    <section class="card-hero home-hero reveal" id="home-hero" aria-labelledby="hero-title">
      <div class="home-hero__glow" aria-hidden="true"></div>
      <div class="home-hero__top">
        <span class="hero-chip">${icon("star")} ${t("home.next")}</span>
        <span class="hero-streak ${alive ? "is-alive" : ""}">
          ${icon("flame")} <b class="mono" data-count="${streak.count}">${num(streak.count)}</b> ${t("home.day")}
        </span>
      </div>
      <div class="home-hero__skeleton" aria-hidden="true">
        <span class="skeleton skeleton--line" style="width:38%;background:rgba(255,255,255,.22)"></span>
        <span class="skeleton skeleton--title" style="width:72%;height:26px;margin-block:12px;background:rgba(255,255,255,.22)"></span>
        <span class="skeleton skeleton--line" style="width:54%;background:rgba(255,255,255,.18)"></span>
      </div>
      <h2 id="hero-title" class="home-hero__title">…</h2>
      <p id="hero-title-alt" class="home-hero__title-alt"></p>
      <div class="home-hero__tags" id="home-hero-tags"></div>
      <div class="home-hero__bar">
        <div class="home-hero__bar-top">
          <span>${t("home.overall")}</span>
          <span><b class="mono" id="home-overall">0</b>%</span>
        </div>
        <div class="hero-progress"><i id="home-hero-bar" style="width:0%"></i></div>
      </div>

      <button class="btn hero-cta" id="hero-cta" disabled>
        ${icon("play")}
        <span>${t("home.start.title")}</span>
        ${icon("arrowRight", "cta-arrow")}
      </button>

      <svg class="home-hero__art" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="96" cy="24" r="26" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.4"/>
        <circle cx="96" cy="24" r="16" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.4"/>
        <circle cx="96" cy="24" r="5" fill="rgba(251,191,36,.95)"/>
        <path d="M8 96h34" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-linecap="round"/>
        <path d="M8 104h18" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </section>

    <div class="stat-row" id="home-stats">
      ${[0, 1, 2]
        .map(
          () => `<div class="stat-card">
            <span class="stat-card__ico skeleton skeleton--circle" style="width:30px;height:30px"></span>
            <b class="skeleton skeleton--line" style="width:44px;height:16px"></b>
            <small class="skeleton skeleton--line" style="width:56px;height:9px"></small>
          </div>`
        )
        .join("")}
    </div>

    <section class="home-goal" id="home-goal" aria-live="polite"></section>

    <section id="home-weak"></section>

    <div class="section-title">
      <h2>${t("home.sections")}</h2>
      <a class="link" href="#/units">${t("home.browse")} ${icon("chevronRight")}</a>
    </div>
    <section class="card card--pad home-secs" id="home-secs">
      <div class="skeleton skeleton--line" style="width:80%"></div>
      <div class="skeleton skeleton--line" style="width:64%;margin-block-start:10px"></div>
      <div class="skeleton skeleton--line" style="width:72%;margin-block-start:10px"></div>
    </section>

    <div class="section-title">
      <h2>${t("home.quick")}</h2>
      <a class="link" href="#/units">${t("units.title")} ${icon("chevronRight")}</a>
    </div>

    <div class="quick-grid">
      <button class="quick-tile" data-go="/placement">
        <span class="quick-tile__ico" style="--c:var(--primary);--bg:var(--primary-soft)">${icon("target")}</span>
        <b>${getLang() === "ar" ? "اختبار المستوى" : "Placement test"}</b>
        <small>${getLang() === "ar" ? "15 سؤالاً" : "15 questions"}</small>
      </button>
      <button class="quick-tile" data-go="/cards">
        <span class="quick-tile__ico" style="--c:var(--accent-strong);--bg:var(--accent-soft)">${icon("cards")}</span>
        <b>${t("nav.cards")}</b>
        <small>${getLang() === "ar" ? "مراجعة ذكية" : "Smart review"}</small>
      </button>
      <button class="quick-tile" data-go="/search">
        <span class="quick-tile__ico" style="--c:var(--violet);--bg:var(--violet-soft)">${icon("search")}</span>
        <b>${t("search.title")}</b>
        <small>${getLang() === "ar" ? "في كل المحتوى" : "Across all content"}</small>
      </button>
      <button class="quick-tile" data-go="/settings">
        <span class="quick-tile__ico" style="--c:var(--success);--bg:var(--success-soft)">${icon("settings")}</span>
        <b>${t("settings.title")}</b>
        <small>${getLang() === "ar" ? "المظهر واللغة" : "Theme & language"}</small>
      </button>
    </div>

    <div class="section-title"><h2>${t("home.status")}</h2></div>
    <section class="card card--pad status-card reveal">
      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--success);background:var(--success-soft)">${icon("check")}</span>
        <div class="setting-row__main">
          <b>${t("home.status.cache")}</b>
          <small id="status-cache-line">${t("home.status.online")}</small>
        </div>
        <span class="chip chip--success"><span class="badge-dot"></span>PWA</span>
      </div>
      <div class="setting-row">
        <span class="setting-row__icon">${icon("lock")}</span>
        <div class="setting-row__main">
          <b>${getLang() === "ar" ? "بياناتك على جهازك" : "Your data stays on device"}</b>
          <small id="status-store-line">${getLang() === "ar" ? "قاعدة بيانات محلية" : "Local database"}</small>
        </div>
        <span class="chip" id="db-kind">…</span>
      </div>
    </section>

    <div class="install-slot" id="install-slot"></div>
    <p class="home-foot">${getLang() === "ar" ? "صُنع بعناية · يعمل دون إنترنت" : "Crafted with care · Works offline"}</p>
  `;

  /* ---------- التفاعلات الثابتة ---------- */
  el.querySelectorAll("[data-go]").forEach((b) => {
    b.addEventListener("click", () => navigate(b.dataset.go));
  });

  /* ---------- حالة التخزين ---------- */
  db.ready().then(() => {
    const k = el.querySelector("#db-kind");
    if (k) k.textContent = db.kind === "dexie" ? "IndexedDB" : "localStorage";
  });

  /* ---------- حالة الاتصال ---------- */
  const paintNet = (online) => {
    const line = el.querySelector("#status-cache-line");
    if (line) line.textContent = online ? t("home.status.online") : t("home.status.offline");
  };
  const onNet = (e) => {
    if (!el.isConnected) {
      document.removeEventListener("lingua:net", onNet);
      return;
    }
    paintNet(e.detail.online);
  };
  paintNet(navigator.onLine);
  document.addEventListener("lingua:net", onNet);

  hydrate(el);
  return el;
}

/* ------------------------------ التعبئة ------------------------------ */
async function hydrate(el) {
  const data = await loadContent();
  const map = await progressMap();
  const info = levelInfo();
  const streak = prefs.get("streak") || { count: 0, best: 0 };
  const goal = Math.max(5, Number(prefs.get("dailyGoal")) || 20);

  const hero = el.querySelector("#home-hero");
  const statsHost = el.querySelector("#home-stats");
  const goalHost = el.querySelector("#home-goal");
  const secsHost = el.querySelector("#home-secs");
  if (!hero) return;

  /* ---------- محتوى غير متاح (أول زيارة دون إنترنت) ---------- */
  if (!data.units.length) {
    hero.querySelector(".home-hero__skeleton")?.remove();
    const title = hero.querySelector("#hero-title");
    if (title) title.textContent = t("units.loadfail");
    const tags = hero.querySelector("#home-hero-tags");
    if (tags) tags.innerHTML = `<span class="chip-on-dark">${t("units.loadfail.sub")}</span>`;
    const cta = el.querySelector("#hero-cta");
    if (cta) {
      cta.disabled = false;
      cta.querySelector("span").textContent = t("action.retry");
      cta.addEventListener("click", () => location.reload());
    }
    if (goalHost) goalHost.innerHTML = "";
    if (secsHost) secsHost.innerHTML = "";
    if (statsHost) statsHost.innerHTML = "";
    return;
  }

  const stats = overallStats(data.units, map);
  const next = nextUnit(data.units, map, prefs.get("lastUnit"));
  const nextSection = next ? data.sections.find((s) => s.id === next.section) : null;
  const nextPct = next ? percentFor(map.get(next.id)) : 0;

  /* ---------- الكارت البطل ---------- */
  hero.querySelector(".home-hero__skeleton")?.remove();
  const titleEl = hero.querySelector("#hero-title");
  if (titleEl) titleEl.textContent = next ? pick(next, "title") : t("units.title");
  /* العنوان باللغة الأخرى أيضاً تحت العنوان الرئيسي */
  const altEl = hero.querySelector("#hero-title-alt");
  if (altEl) {
    const alt = next ? (getLang() === "ar" ? next.title_en : next.title_ar) : "";
    altEl.textContent = alt || "";
    altEl.className = `home-hero__title-alt ${getLang() === "ar" ? "en" : ""}`;
    if (!alt) altEl.style.display = "none";
  }

  const tags = el.querySelector("#home-hero-tags");
  if (tags && next) {
    tags.innerHTML = `
      ${nextSection ? `<span class="chip-on-dark">${esc(pick(nextSection, "title"))}</span>` : ""}
      <span class="hero-meta">${icon("clock")} ${t("units.min", { n: num(next.minutes) })}</span>
      <span class="hero-meta">${icon("target")} ${t("units.ex", { n: num(next.exercises.length) })}</span>
      <span class="hero-level">${esc(next.level)}</span>`;
  }

  const overallEl = el.querySelector("#home-overall");
  if (overallEl) overallEl.textContent = num(stats.overall);
  const heroBar = el.querySelector("#home-hero-bar");
  if (heroBar) heroBar.style.width = `${Math.max(2, stats.overall)}%`;

  const cta = el.querySelector("#hero-cta");
  if (cta && next) {
    const label =
      stats.overall >= 100 ? t("units.review") : stats.done > 0 ? t("home.continue.title") : t("home.start.title");
    cta.disabled = false;
    cta.querySelector("span").textContent = label;
    cta.addEventListener("click", () => navigate(`/unit/${next.id}`));
  }

  if (heroBar && !stats.overall) heroBar.style.width = "0%";

  /* ---------- الإحصاءات ---------- */
  if (statsHost) {
    statsHost.innerHTML = `
      <div class="stat-card reveal">
        <span class="stat-card__ico" style="--c:var(--success);--bg:var(--success-soft)">${icon("trophy")}</span>
        <b class="mono" data-count="${stats.done}">${num(stats.done)}</b>
        <small>${t("home.completed")}</small>
      </div>
      <div class="stat-card reveal">
        <span class="stat-card__ico" style="--c:var(--primary);--bg:var(--primary-soft)">${icon("sparkles")}</span>
        <b class="mono" data-count="${prefs.get("xp") || 0}">${num(prefs.get("xp") || 0)}</b>
        <small>XP</small>
      </div>
      <div class="stat-card reveal">
        <span class="stat-card__ico" style="--c:var(--accent-strong);--bg:var(--accent-soft)">${icon("flame")}</span>
        <b class="mono" data-count="${streak.count}">${num(streak.count)}</b>
        <small>${t("home.streak")}</small>
      </div>`;
  }

  /* ---------- هدف اليوم ---------- */
  const goalPct = Math.min(100, Math.round((stats.todayMinutes / goal) * 100));
  if (goalHost) {
    goalHost.innerHTML = `
      <div class="card card--pad home-goal__card reveal">
        <div class="home-goal__head">
          <span class="setting-row__icon" style="--c:var(--accent-strong);background:var(--accent-soft)">${icon("target")}</span>
          <div class="setting-row__main">
            <b>${t("home.goal.today")}</b>
            <small>${t("home.goal.mins", { done: num(stats.todayMinutes), goal: num(goal) })}</small>
          </div>
          <span class="chip ${goalPct >= 100 ? "chip--success" : "chip--accent"}">${num(goalPct)}%</span>
        </div>
        <div class="progress progress--accent"><span class="progress__fill" id="goal-fill"></span></div>
        <p class="home-goal__hint">${goalPct >= 100 ? t("home.goal.done") : t("home.goal.hint")}</p>
      </div>`;
  }

  /* ---------- نقاط الضعف (من أخطاء التمارين) ---------- */
  const weakHost = el.querySelector("#home-weak");
  if (weakHost) {
    try {
      const weak = await weakSummary();
      if (weak.total > 0) {
        const topUnits = weak.byUnit
          .slice(0, 3)
          .map((w) => {
            const u = data.units.find((x) => x.id === w.unitId);
            return u ? `${esc(pick(u, "title"))} (${num(w.count)})` : "";
          })
          .filter(Boolean)
          .join(" · ");
        const topType = Object.entries(weak.byType).sort((a, b) => b[1] - a[1])[0]?.[0];
        const typeAr = { mcq: "اختيار من متعدد", fill: "إكمال فراغ", drag: "ترتيب كلمات", listen: "استماع وإملاء", speak: "تحدّث" };
        const typeEn = { mcq: "multiple choice", fill: "fill the gap", drag: "word order", listen: "listening", speak: "speaking" };
        const isAr = getLang() === "ar";
        weakHost.innerHTML = `
          <div class="section-title"><h2>${isAr ? "نقاط تحتاج تركيزاً" : "Needs focus"}</h2></div>
          <section class="card card--pad reveal">
            <div class="setting-row">
              <span class="setting-row__icon" style="--c:var(--danger);background:color-mix(in srgb, var(--danger) 12%, transparent)">${icon("target")}</span>
              <div class="setting-row__main">
                <b>${isAr ? `${num(weak.total)} أخطاء مسجلة من تمارينك` : `${num(weak.total)} mistakes from your practice`}</b>
                <small>${topUnits}${topType ? ` · ${isAr ? "أكثرها في" : "mostly"}: ${isAr ? typeAr[topType] || topType : typeEn[topType] || topType}` : ""}</small>
              </div>
              <span class="chip">${icon("refresh")} ${num(weak.cardIds.length)}</span>
            </div>
            <button class="btn btn--soft btn--block" id="weak-cta" style="margin-block-start:12px">
              ${icon("brain")} ${isAr ? "راجع نقاط ضعفك" : "Review your weak points"}
            </button>
          </section>`;
        weakHost.querySelector("#weak-cta")?.addEventListener("click", () => {
          try {
            sessionStorage.setItem("lingua.weakPreset", JSON.stringify(weak.cardIds));
          } catch {}
          navigate("/cards");
        });
        observeReveals(el);
      }
    } catch {}
  }

  /* ---------- تقدّم الأقسام ---------- */
  if (secsHost) {
    const rows = data.sections
      .filter((s) => data.units.some((u) => u.section === s.id))
      .map((s) => {
        const list = data.units.filter((u) => u.section === s.id);
        const pct = Math.round(list.reduce((sum, u) => sum + percentFor(map.get(u.id)), 0) / list.length);
        return { section: s, count: list.length, pct };
      });

    secsHost.innerHTML = rows
      .map(({ section, count, pct }) => {
        const c = COLORS[section.color] || "var(--primary)";
        return `<button class="home-sec" data-section="${section.id}">
          <span class="home-sec__ico" style="--c:${c};background:color-mix(in srgb, ${c} 13%, transparent)">${icon(section.icon || "book")}</span>
          <span class="home-sec__body">
            <span class="home-sec__top"><b>${esc(pick(section, "title"))}</b><small class="mono">${num(pct)}%</small></span>
            <span class="home-sec__bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
            <small class="home-sec__meta">${t("units.count", { n: num(count) })}</small>
          </span>
          <span class="home-sec__chev">${icon("chevronRight")}</span>
        </button>`;
      })
      .join("");

    secsHost.querySelectorAll("[data-section]").forEach((b) => {
      b.addEventListener("click", () => {
        prefs.patch({ unitsSection: b.dataset.section }, { silent: true });
        navigate("/units");
      });
    });
  }

  /* ---------- حركة الأشرطة والعدّادات ---------- */
  const fill = el.querySelector("#goal-fill");
  if (fill) {
    // قراءة القيمة الابتدائية أولاً حتى يعمل الانتقال حتى بدون إطارات رسم
    void fill.offsetWidth;
    fill.style.transform = `scaleX(${goalPct / 100})`;
  }
  el.querySelectorAll("[data-count]").forEach((n, i) => {
    const to = Number(n.dataset.count) || 0;
    setTimeout(() => countUp(n, to, 900, (v) => num(Math.round(v))), 90 * i);
  });

  // عناصر جديدة تحمل .reveal أُضيفت بعد الملاحظة الأولى
  observeReveals(el);

  /* ---------- هل الوحدة التالية مكتملة؟ (لمسة تحفيزية) ---------- */
  if (nextPct >= 100) hero.classList.add("is-complete");
}
