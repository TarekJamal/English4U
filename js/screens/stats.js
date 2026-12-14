/* ==========================================================================
   Lingua — Stats
   مستوى وXP، مخطط أسبوعي مرسوم يدوياً، خريطة حرارة 28 يوماً، تقدّم الأقسام،
   الشارات، وإحصاءات البطاقات — كلها محسوبة من البيانات الحقيقية.
   ========================================================================== */

import { tr, num, weekdayShort, pick } from "../core/i18n.js";
import { prefs, levelInfo, todayKey } from "../core/store.js";
import { icon } from "../icons.js";
import { esc, openSheet } from "../core/ui.js";
import { db } from "../core/db.js";
import { loadContent } from "../features/content.js";
import { progressMap, percentFor, overallStats } from "../features/progress.js";
import { cardStats, ensureSeed } from "../features/srs.js";
import { BADGES, unlockedBadges } from "../features/gamification.js";

const COLORS = {
  blue: "var(--primary)",
  violet: "var(--violet)",
  amber: "var(--accent-strong)",
  green: "var(--success)",
};

const TONES = {
  primary: ["var(--primary)", "var(--primary-soft)"],
  violet: ["var(--violet)", "var(--violet-soft)"],
  accent: ["var(--accent-strong)", "var(--accent-soft)"],
  info: ["var(--info)", "var(--info-soft)"],
  success: ["var(--success)", "var(--success-soft)"],
  danger: ["var(--danger)", "var(--danger-soft)"],
};

const pad2 = (n) => String(n).padStart(2, "0");

export function statsScreen() {
  const el = document.createElement("div");
  el.className = "page stats-page";

  el.innerHTML = `
    <header class="page-head">
      <h1>${tr("الإحصائيات", "Your stats")}</h1>
      <p>${tr("صورتك الحقيقية: أين بدأت، وأين أنت الآن.", "The honest picture: where you started and where you are now.")}</p>
    </header>

    <section class="stats-hero card-hero" id="stats-hero" aria-live="polite">
      <div class="stats-hero__skel">
        <div class="skeleton skeleton--line" style="width:32%;background:rgba(255,255,255,.25)"></div>
        <div class="skeleton skeleton--title" style="width:60%;height:34px;margin-block:14px;background:rgba(255,255,255,.25)"></div>
        <div class="skeleton skeleton--line" style="width:76%;background:rgba(255,255,255,.2)"></div>
      </div>
    </section>

    <div class="stat-row stats-tiles" id="stats-tiles">
      ${Array.from({ length: 4 })
        .map(
          () => `<div class="stat-card">
            <span class="stat-card__ico skeleton skeleton--circle" style="width:30px;height:30px"></span>
            <b class="skeleton skeleton--line" style="width:40px;height:16px"></b>
            <small class="skeleton skeleton--line" style="width:52px;height:9px"></small>
          </div>`
        )
        .join("")}
    </div>

    <section class="stats-panel" id="stats-week" aria-labelledby="stats-week-title">
      <div class="stats-panel__head">
        <div>
          <h2 id="stats-week-title">${tr("آخر سبعة أيام", "Last seven days")}</h2>
          <p>${tr("دقائق التعلّم اليومية", "Minutes of learning per day")}</p>
        </div>
        <span class="chip" id="stats-week-total">…</span>
      </div>
      <div class="stats-chart" id="stats-chart">
        <div class="skeleton skeleton--card" style="height:180px"></div>
      </div>
    </section>

    <section class="stats-panel" id="stats-heat" aria-labelledby="stats-heat-title">
      <div class="stats-panel__head">
        <div>
          <h2 id="stats-heat-title">${tr("آخر 28 يوماً", "Last 28 days")}</h2>
          <p>${tr("كل مربّع يوم — كلّما زاد اللون زاد النشاط", "One square per day — deeper colour means more activity")}</p>
        </div>
        <span class="chip chip--success" id="stats-heat-days">…</span>
      </div>
      <div class="stats-heat" id="stats-heatmap"></div>
    </section>

    <div class="section-title">
      <h2>${tr("تقدّم الأقسام", "Section progress")}</h2>
      <a class="link" href="#/units">${tr("الوحدات", "Units")} ${icon("chevronRight")}</a>
    </div>
    <section class="card stats-sections" id="stats-sections">
      <div class="skeleton skeleton--line" style="width:78%"></div>
      <div class="skeleton skeleton--line" style="width:62%;margin-block-start:10px"></div>
      <div class="skeleton skeleton--line" style="width:70%;margin-block-start:10px"></div>
    </section>

    <div class="section-title">
      <h2>${tr("الشارات", "Badges")}</h2>
      <span class="chip" id="stats-badge-count">…</span>
    </div>
    <div class="stats-badges" id="stats-badges"></div>

    <div class="section-title"><h2>${tr("البطاقات", "Flashcards")}</h2></div>
    <section class="card card--pad stats-cards" id="stats-cards">
      <div class="skeleton skeleton--line" style="width:64%"></div>
      <div class="skeleton skeleton--line" style="width:80%;margin-block-start:10px"></div>
    </section>
  `;

  hydrate(el);
  return el;
}

/* ------------------------------ التعبئة ------------------------------ */

async function hydrate(el) {
  await ensureSeed();
  const [data, map, sessions, stats, notes] = await Promise.all([
    loadContent(),
    progressMap(),
    db.allSessions(),
    cardStats(),
    db.allNotes(),
  ]);
  if (!el.isConnected) return;

  const info = levelInfo();
  const streak = prefs.get("streak") || { count: 0, best: 0 };
  const unlocked = new Set(unlockedBadges());
  const overall = data.units.length ? overallStats(data.units, map) : { total: 0, done: 0, mastered: 0, overall: 0, todayMinutes: 0 };

  /* ------------------------------ البطل ------------------------------ */
  const hero = el.querySelector("#stats-hero");
  if (hero) {
    const remaining = Math.max(0, info.need - info.xpInto);
    const placement = prefs.get("level");
    hero.innerHTML = `
      <div class="stats-hero__top">
        <span class="hero-chip">${icon("sparkles")} ${tr("ملخّص التقدّم", "Progress summary")}</span>
        <span class="stats-hero__level mono">${tr("مستوى", "Lv")} <b>${num(info.level)}</b></span>
      </div>
      <h1 class="stats-hero__title">${tr(`المستوى ${num(info.level)}`, `Level ${num(info.level)}`)}</h1>
      <p class="stats-hero__sub">${remaining
        ? tr(`تبقّى ${num(remaining)} XP للمستوى ${num(info.level + 1)}.`, `${num(remaining)} XP to level ${num(info.level + 1)}.`)
        : tr("جاهز للمستوى التالي!", "Ready for the next level!")}</p>

      <div class="stats-xp">
        <div class="stats-xp__row">
          <span>${num(info.xpInto)} / ${num(info.need)} XP</span>
          <b>${num(info.pct)}%</b>
        </div>
        <div class="hero-progress"><i style="width:${Math.max(2, info.pct)}%"></i></div>
      </div>

      <div class="stats-hero__chips">
        <span class="cards-chip">${icon("flame")} ${num(streak.count)} ${tr("يوم متتالي", "day streak")}</span>
        <span class="cards-chip">${icon("bolt")} ${num(prefs.get("xp") || 0)} XP</span>
        <span class="cards-chip">${icon("award")} ${num(unlocked.size)} / ${num(BADGES.length)} ${tr("شارة", "badges")}</span>
        ${placement ? `<a class="cards-chip" href="#/placement">${icon("target")} ${esc(placement)}</a>` : ""}
      </div>

      <svg class="stats-hero__art" viewBox="0 0 150 130" fill="none" aria-hidden="true">
        <circle cx="112" cy="34" r="26" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.5"/>
        <circle cx="112" cy="34" r="17" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>
        <circle cx="112" cy="34" r="5" fill="#fbbf24"/>
        <path d="M12 104h44M12 112h26" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-linecap="round"/>
        <path d="M18 84l12-12 12 8 14-20 12 10" stroke="rgba(251,191,36,.75)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }

  /* ------------------------------ المربّعات ------------------------------ */
  const tiles = el.querySelector("#stats-tiles");
  if (tiles) {
    const avg = averageScore(map);
    tiles.innerHTML = `
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--success);background:var(--success-soft)">${icon("book")}</span>
        <b class="mono">${num(overall.done)}</b>
        <small>${tr("وحدة مقروءة", "units read")}</small>
      </div>
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--accent-strong);background:var(--accent-soft)">${icon("trophy")}</span>
        <b class="mono">${num(overall.mastered)}</b>
        <small>${tr("وحدة متقنة", "mastered")}</small>
      </div>
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--primary);background:var(--primary-soft)">${icon("target")}</span>
        <b class="mono">${avg == null ? "—" : `${num(avg)}%`}</b>
        <small>${tr("متوسط التمارين", "avg. practice")}</small>
      </div>
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--violet);background:var(--violet-soft)">${icon("note")}</span>
        <b class="mono">${num(notes.filter((n) => (n.text || "").trim()).length)}</b>
        <small>${tr("ملاحظة", "notes")}</small>
      </div>`;
  }

  /* ------------------------------ المخطط الأسبوعي ------------------------------ */
  paintWeek(el, sessions);

  /* ------------------------------ خريطة الحرارة ------------------------------ */
  paintHeatmap(el, sessions);

  /* ------------------------------ الأقسام ------------------------------ */
  const sectionsHost = el.querySelector("#stats-sections");
  if (sectionsHost) {
    const rows = data.sections
      .filter((s) => data.units.some((u) => u.section === s.id))
      .map((s) => {
        const list = data.units.filter((u) => u.section === s.id);
        const pct = Math.round(list.reduce((sum, u) => sum + percentFor(map.get(u.id)), 0) / list.length);
        return { section: s, count: list.length, pct };
      });

    sectionsHost.innerHTML = rows.length
      ? rows
          .map(({ section, count, pct }) => {
            const c = COLORS[section.color] || "var(--primary)";
            return `<a class="stats-section" href="#/units" data-section="${section.id}">
              <span class="stats-section__ico" style="--c:${c};background:color-mix(in srgb, ${c} 13%, transparent)">${icon(section.icon || "book")}</span>
              <span class="stats-section__body">
                <span class="stats-section__top"><b>${esc(pick(section, "title"))}</b><small class="mono">${num(pct)}%</small></span>
                <span class="home-sec__bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
                <small class="stats-section__meta">${tr(`${num(count)} وحدات`, `${num(count)} units`)}</small>
              </span>
              <span class="stats-section__chev">${icon("chevronRight")}</span>
            </a>`;
          })
          .join("")
      : `<div class="empty">${icon("book")}<b>${tr("لا محتوى بعد", "No content yet")}</b></div>`;

    sectionsHost.querySelectorAll("[data-section]").forEach((link) => {
      link.addEventListener("click", () => prefs.patch({ unitsSection: link.dataset.section }, { silent: true }));
    });
  }

  /* ------------------------------ الشارات ------------------------------ */
  const badgesHost = el.querySelector("#stats-badges");
  const badgeChip = el.querySelector("#stats-badge-count");
  if (badgeChip) badgeChip.textContent = tr(`${num(unlocked.size)} من ${num(BADGES.length)}`, `${num(unlocked.size)} of ${num(BADGES.length)}`);
  if (badgesHost) {
    badgesHost.innerHTML = BADGES.map((b) => {
      const on = unlocked.has(b.id);
      const [c, bg] = TONES[b.color] || TONES.primary;
      return `<button class="stats-badge ${on ? "is-on" : "is-locked"}" data-badge="${b.id}" type="button"
        style="--c:${c};--bg:${bg}" aria-label="${esc(tr(b.ar, b.en))}${on ? "" : " — " + tr("مقفلة", "locked")}">
        <span class="stats-badge__ico">${icon(on ? b.icon : "lock")}</span>
        <b>${esc(tr(b.ar, b.en))}</b>
        ${on ? "" : `<small>${tr("مقفلة", "Locked")}</small>`}
      </button>`;
    }).join("");

    badgesHost.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-badge]");
      if (!btn) return;
      const badge = BADGES.find((b) => b.id === btn.dataset.badge);
      if (!badge) return;
      const on = unlocked.has(badge.id);
      openSheet({
        title: tr(badge.ar, badge.en),
        body: tr(badge.desc_ar, badge.desc_en),
        content: (() => {
          const wrap = document.createElement("div");
          wrap.className = "stats-badge-sheet";
          wrap.innerHTML = `<span class="stats-badge-sheet__ico" style="--c:${(TONES[badge.color] || TONES.primary)[0]};--bg:${(TONES[badge.color] || TONES.primary)[1]}">${icon(badge.icon)}</span>
            <span class="chip ${on ? "chip--success" : ""}">${icon(on ? "check" : "lock")} ${on ? tr("مفتوحة", "Unlocked") : tr("لم تُفتح بعد", "Not unlocked yet")}</span>`;
          return wrap;
        })(),
        actions: [{ label: tr("تم", "Done"), value: true, variant: "primary" }],
      });
    });
  }

  /* ------------------------------ البطاقات ------------------------------ */
  const cardsHost = el.querySelector("#stats-cards");
  if (cardsHost) {
    const total = Math.max(1, stats.total);
    const newPct = Math.round((stats.newCards / total) * 100);
    const maturePct = Math.round((stats.mature / total) * 100);
    const learningPct = Math.max(0, 100 - newPct - maturePct);
    cardsHost.innerHTML = `
      <div class="stats-cards__top">
        <div>
          <h2>${tr("مجموعتك", "Your deck")}</h2>
          <p>${tr("توزيع البطاقات حسب درجة التثبيت", "Cards split by how well they're fixed in memory")}</p>
        </div>
        <span class="chip chip--primary">${icon("brain")} ${num(stats.total)}</span>
      </div>
      <div class="stats-stack" aria-hidden="true">
        <i class="stats-stack__new" style="width:${newPct}%"></i>
        <i class="stats-stack__learn" style="width:${learningPct}%"></i>
        <i class="stats-stack__mature" style="width:${maturePct}%"></i>
      </div>
      <div class="stats-legend">
        <span><i style="background:var(--info)"></i>${tr("جديدة", "New")} <b class="mono">${num(stats.newCards)}</b></span>
        <span><i style="background:var(--accent)"></i>${tr("قيد التعلّم", "Learning")} <b class="mono">${num(stats.learned - stats.mature)}</b></span>
        <span><i style="background:var(--success)"></i>${tr("راسخة", "Mature")} <b class="mono">${num(stats.mature)}</b></span>
      </div>
      <div class="stats-cards__foot">
        <span class="chip chip--accent">${icon("bolt")} ${num(stats.due)} ${tr("مستحقة", "due")}</span>
        <span class="chip">${icon("refresh")} ${num(stats.reviews)} ${tr("مراجعة", "reviews")}</span>
        <a class="link" href="#/cards">${tr("افتح البطاقات", "Open cards")} ${icon("chevronRight")}</a>
      </div>`;
  }
}

/* ------------------------------ المخطط ------------------------------ */

function sessionMinutes(session) {
  const m = Number(session?.minutes);
  if (Number.isFinite(m) && m > 0) return m;
  return session?.kind === "cards" ? 1 : 0;
}

function minutesByDay(sessions) {
  const map = new Map();
  for (const s of sessions) {
    if (!s?.at) continue;
    const key = todayKey(new Date(s.at));
    map.set(key, (map.get(key) || 0) + sessionMinutes(s));
  }
  return map;
}

function lastDays(count) {
  const out = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    out.push(d);
  }
  return out;
}

function paintWeek(el, sessions) {
  const host = el.querySelector("#stats-chart");
  const totalChip = el.querySelector("#stats-week-total");
  if (!host) return;

  const byDay = minutesByDay(sessions);
  const days = lastDays(7).map((d) => {
    const key = todayKey(d);
    return { date: d, key, minutes: Math.round((byDay.get(key) || 0) * 10) / 10 };
  });
  const total = Math.round(days.reduce((sum, d) => sum + d.minutes, 0));
  if (totalChip) totalChip.textContent = tr(`${num(total)} دقيقة`, `${num(total)} min`);

  const goal = Math.max(5, Number(prefs.get("dailyGoal")) || 20);
  const max = Math.max(goal, ...days.map((d) => d.minutes), 8);
  const W = 360;
  const H = 178;
  const padL = 16;
  const padR = 10;
  const top = 28;
  const bottom = 30;
  const plotW = W - padL - padR;
  const plotH = H - top - bottom;
  const slot = plotW / days.length;
  const barW = Math.min(34, slot * 0.56);
  const goalY = H - bottom - (goal / max) * plotH;

  const bars = days
    .map((d, i) => {
      const h = Math.max(3, (d.minutes / max) * plotH);
      const x = padL + i * slot + (slot - barW) / 2;
      const y = H - bottom - h;
      const label = weekdayShort(d.date, "narrow");
      const isToday = i === days.length - 1;
      const empty = d.minutes === 0;
      return `<g class="chart-col ${isToday ? "is-today" : ""}">
        <rect class="chart-bar__hit" x="${(padL + i * slot).toFixed(1)}" y="${top - 16}" width="${slot.toFixed(1)}" height="${plotH + 34}" rx="8" fill="transparent"/>
        <rect class="chart-bar ${empty ? "is-empty" : ""}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(7, barW / 2).toFixed(1)}"/>
        ${empty ? "" : `<circle class="chart-dot" cx="${(x + barW / 2).toFixed(1)}" cy="${(y - 6).toFixed(1)}" r="2.4"/>`}
        <text class="chart-val" x="${(x + barW / 2).toFixed(1)}" y="${(y - 12).toFixed(1)}" text-anchor="middle">${d.minutes ? num(d.minutes) : ""}</text>
        <text class="chart-day ${isToday ? "is-today" : ""}" x="${(x + barW / 2).toFixed(1)}" y="${H - 9}" text-anchor="middle">${esc(label)}</text>
      </g>`;
    })
    .join("");

  host.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="stats-svg" role="img"
         aria-label="${tr("مخطط دقائق التعلّم في آخر سبعة أيام", "Learning minutes over the last seven days")}">
      <defs>
        <linearGradient id="statsBarGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#2563eb"/>
          <stop offset="1" stop-color="#60a5fa"/>
        </linearGradient>
      </defs>

      <line class="chart-grid" x1="${padL}" y1="${(H - bottom - plotH / 3).toFixed(1)}" x2="${W - padR}" y2="${(H - bottom - plotH / 3).toFixed(1)}"/>
      <line class="chart-grid" x1="${padL}" y1="${(H - bottom - (plotH * 2) / 3).toFixed(1)}" x2="${W - padR}" y2="${(H - bottom - (plotH * 2) / 3).toFixed(1)}"/>

      <line class="chart-goal" x1="${padL}" y1="${goalY.toFixed(1)}" x2="${W - padR}" y2="${goalY.toFixed(1)}"/>
      <text class="chart-goal-label" x="${W - padR}" y="${(goalY - 5).toFixed(1)}" text-anchor="end">${tr("الهدف", "goal")} ${num(goal)}${tr("د", "m")}</text>

      ${bars}

      <path class="chart-baseline" d="M${padL - 2} ${H - bottom + 1} C ${W * 0.28} ${H - bottom - 1}, ${W * 0.55} ${H - bottom + 2}, ${W - padR + 2} ${H - bottom}" />
    </svg>
    <p class="stats-chart__note">${total
      ? tr("كل عمود يوم واحد. الخطّ المتقطّع هو هدفك اليومي.", "Each bar is one day. The dashed line is your daily goal.")
      : tr("لم تسجّل نشاطاً هذا الأسبوع بعد — ابدأ بجلسة قصيرة.", "No activity this week yet — start with a short session.")}</p>`;
}

function paintHeatmap(el, sessions) {
  const host = el.querySelector("#stats-heatmap");
  const chip = el.querySelector("#stats-heat-days");
  if (!host) return;

  const byDay = minutesByDay(sessions);
  const days = lastDays(28).map((d) => {
    const key = todayKey(d);
    return { date: d, key, minutes: Math.round(byDay.get(key) || 0) };
  });
  const goal = Math.max(5, Number(prefs.get("dailyGoal")) || 20);
  const active = days.filter((d) => d.minutes > 0).length;
  if (chip) chip.textContent = tr(`${num(active)} يوم نشِط`, `${num(active)} active days`);

  const heads = days.slice(0, 7).map((d) => weekdayShort(d.date, "narrow"));

  const level = (m) => {
    if (!m) return 0;
    const p = m / goal;
    if (p < 0.34) return 1;
    if (p < 0.67) return 2;
    if (p < 1) return 3;
    return 4;
  };

  host.innerHTML = `
    <div class="heat-head" aria-hidden="true">${heads.map((h) => `<span>${esc(h)}</span>`).join("")}</div>
    <div class="heat-grid" role="list">
      ${days
        .map((d) => {
          const dstr = `${pad2(d.date.getDate())}/${pad2(d.date.getMonth() + 1)}`;
          return `<span class="heat-cell l${level(d.minutes)}" role="listitem"
            title="${dstr} — ${num(d.minutes)} ${tr("دقيقة", "min")}"
            aria-label="${dstr} — ${num(d.minutes)} ${tr("دقيقة", "min")}"></span>`;
        })
        .join("")}
    </div>
    <div class="heat-legend" aria-hidden="true">
      <span>${tr("أقل", "Less")}</span>
      <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>
      <span>${tr("أكثر", "More")}</span>
    </div>`;

  host.querySelectorAll(".heat-cell").forEach((cell, i) => {
    cell.style.setProperty("--d", `${i * 8}ms`);
  });
}

function averageScore(map) {
  const values = [...map.values()].map((r) => r?.bestScore).filter((n) => typeof n === "number");
  if (!values.length) return null;
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}
