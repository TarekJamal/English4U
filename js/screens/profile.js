/* ==========================================================================
   Lingua — Profile
   هويتك داخل التطبيق: الاسم، المستوى، السلسلة، الشارات، ملاحظاتك، والاختصارات
   ========================================================================== */

import { tr, num, pick, getLang } from "../core/i18n.js";
import { prefs, levelInfo } from "../core/store.js";
import { icon } from "../icons.js";
import { esc, toast, confirmSheet } from "../core/ui.js";
import { db } from "../core/db.js";
import { loadContent } from "../features/content.js";
import { progressMap } from "../features/progress.js";
import { cardStats, ensureSeed } from "../features/srs.js";
import { BADGES, unlockedBadges } from "../features/gamification.js";

const TONES = {
  primary: ["var(--primary)", "var(--primary-soft)"],
  violet: ["var(--violet)", "var(--violet-soft)"],
  accent: ["var(--accent-strong)", "var(--accent-soft)"],
  info: ["var(--info)", "var(--info-soft)"],
  success: ["var(--success)", "var(--success-soft)"],
  danger: ["var(--danger)", "var(--danger-soft)"],
};

export function profileScreen() {
  const el = document.createElement("div");
  el.className = "page profile-page";

  const name = String(prefs.get("name") || "").trim();
  const display = name || tr("متعلّم لغوي", "Language learner");
  const initial = (name ? name[0] : getLang() === "ar" ? "ط" : "L").toUpperCase();
  const info = levelInfo();

  el.innerHTML = `
    <section class="profile-hero card-hero" aria-labelledby="profile-title">
      <div class="profile-hero__glow" aria-hidden="true"></div>
      <div class="profile-top">
        <div class="profile-avatar" id="profile-avatar">
          <span id="profile-initial">${esc(initial)}</span>
          <b class="mono">${tr("م", "L")}${num(info.level)}</b>
        </div>
        <div class="profile-id">
          <p class="profile-eyebrow">${icon("user")} ${tr("ملفّك الشخصي", "Your profile")}</p>
          <form class="profile-name" id="profile-name-form">
            <input id="profile-name" type="text" maxlength="40" autocomplete="nickname"
                   value="${esc(name)}" placeholder="${tr("اكتب اسمك…", "Type your name…")}"
                   aria-label="${tr("اسمك", "Your name")}" />
            <button class="profile-name__save" type="submit" aria-label="${tr("حفظ الاسم", "Save name")}">${icon("check")}</button>
          </form>
          <p class="profile-sub" id="profile-title">${esc(display)}</p>
          <div class="profile-chips">
            <span class="cards-chip">${icon("bolt")} ${num(prefs.get("xp") || 0)} XP</span>
            <span class="cards-chip">${icon("flame")} ${num((prefs.get("streak") || {}).count || 0)} ${tr("يوم", "days")}</span>
            <span class="cards-chip">${icon("award")} ${num(unlockedBadges().length)} ${tr("شارة", "badges")}</span>
            ${prefs.get("level") ? `<a class="cards-chip" href="#/placement">${icon("target")} ${esc(prefs.get("level"))}</a>` : ""}
          </div>
        </div>
      </div>

      <svg class="profile-hero__art" viewBox="0 0 130 120" fill="none" aria-hidden="true">
        <circle cx="98" cy="30" r="24" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.4"/>
        <circle cx="98" cy="30" r="14" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.4"/>
        <circle cx="98" cy="30" r="4.5" fill="#fbbf24"/>
        <path d="M16 94h40M16 101h24" stroke="rgba(255,255,255,.24)" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </section>

    <section class="card card--pad profile-level" aria-labelledby="profile-level-title">
      <div class="profile-level__head">
        <div>
          <h2 id="profile-level-title">${tr(`المستوى ${num(info.level)}`, `Level ${num(info.level)}`)}</h2>
          <p>${tr(`${num(info.xpInto)} من ${num(info.need)} XP`, `${num(info.xpInto)} of ${num(info.need)} XP`)}</p>
        </div>
        <span class="chip chip--primary">${icon("sparkles")} ${num(info.pct)}%</span>
      </div>
      <div class="progress" aria-hidden="true"><span class="progress__fill" id="profile-xp-fill"></span></div>
      <p class="profile-level__hint">${tr(
        `تبقّى ${num(Math.max(0, info.need - info.xpInto))} XP للمستوى ${num(info.level + 1)}.`,
        `${num(Math.max(0, info.need - info.xpInto))} XP to level ${num(info.level + 1)}.`
      )}</p>
    </section>

    <div class="stat-row profile-tiles" id="profile-tiles">
      ${Array.from({ length: 4 })
        .map(
          () => `<div class="stat-card">
            <span class="stat-card__ico skeleton skeleton--circle" style="width:30px;height:30px"></span>
            <b class="skeleton skeleton--line" style="width:38px;height:16px"></b>
            <small class="skeleton skeleton--line" style="width:48px;height:9px"></small>
          </div>`
        )
        .join("")}
    </div>

    <div class="section-title">
      <h2>${tr("الشارات", "Badges")}</h2>
      <a class="link" href="#/stats">${tr("كل الشارات", "All badges")} ${icon("chevronRight")}</a>
    </div>
    <div class="profile-badges" id="profile-badges"></div>

    <div class="section-title">
      <h2>${tr("ملاحظاتي", "My notes")}</h2>
      <span class="chip" id="profile-notes-count">…</span>
    </div>
    <div class="profile-notes" id="profile-notes"></div>

    <div class="section-title"><h2>${tr("اختصارات", "Shortcuts")}</h2></div>
    <section class="card profile-links">
      <a class="profile-link" href="#/placement">
        <span class="profile-link__ico" style="--c:var(--primary);--bg:var(--primary-soft)">${icon("target")}</span>
        <span class="profile-link__body">
          <b>${tr("اختبار المستوى", "Placement test")}</b>
          <small>${prefs.get("level") ? tr(`مستواك الحالي ${prefs.get("level")}`, `Current level ${prefs.get("level")}`) : tr("اكتشف نقطة البداية المناسبة", "Find your starting point")}</small>
        </span>
        ${icon("chevronRight")}
      </a>
      <a class="profile-link" href="#/cards">
        <span class="profile-link__ico" style="--c:var(--accent-strong);--bg:var(--accent-soft)">${icon("cards")}</span>
        <span class="profile-link__body">
          <b>${tr("البطاقات", "Flashcards")}</b>
          <small id="profile-cards-line">${tr("مراجعة ذكية", "Smart review")}</small>
        </span>
        ${icon("chevronRight")}
      </a>
      <a class="profile-link" href="#/stats">
        <span class="profile-link__ico" style="--c:var(--violet);--bg:var(--violet-soft)">${icon("chart")}</span>
        <span class="profile-link__body">
          <b>${tr("الإحصائيات", "Stats")}</b>
          <small>${tr("تقدّمك في صورة واحدة", "Your progress at a glance")}</small>
        </span>
        ${icon("chevronRight")}
      </a>
      <a class="profile-link" href="#/settings">
        <span class="profile-link__ico" style="--c:var(--success);--bg:var(--success-soft)">${icon("settings")}</span>
        <span class="profile-link__body">
          <b>${tr("الإعدادات", "Settings")}</b>
          <small>${tr("المظهر، اللغة، والبيانات", "Appearance, language, data")}</small>
        </span>
        ${icon("chevronRight")}
      </a>
    </section>

    <p class="profile-foot">${icon("lock")} ${tr("كل شيء محفوظ على جهازك فقط.", "Everything stays on your device.")}</p>
  `;

  bindName(el);
  hydrate(el, info);
  return el;
}

/* ------------------------------ الاسم ------------------------------ */

function bindName(el) {
  const form = el.querySelector("#profile-name-form");
  const input = el.querySelector("#profile-name");
  const sub = el.querySelector(".profile-sub");
  const initialEl = el.querySelector("#profile-initial");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = input.value.trim().slice(0, 40);
    prefs.patch({ name });
    const display = name || tr("متعلّم لغوي", "Language learner");
    sub.textContent = display;
    initialEl.textContent = (name ? name[0] : getLang() === "ar" ? "ط" : "L").toUpperCase();
    toast(name ? tr("تم حفظ اسمك", "Name saved") : tr("الاسم الافتراضي مفعّل", "Default name restored"), "ok", 1800);
    input.blur();
  });

  input?.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = prefs.get("name") || "";
      input.blur();
    }
  });
}

/* ------------------------------ التعبئة ------------------------------ */

/* بطاقة إنجاز قابلة للمشاركة (Canvas محلي: مشاركة إن أمكن، وإلا تنزيل PNG) */
async function shareAchievement({ mastered, reviewed, info }) {
  try {
    const ar = getLang() === "ar";
    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = 630;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 1200, 630);
    g.addColorStop(0, "#2563EB");
    g.addColorStop(1, "#1E40AF");
    x.fillStyle = g;
    x.fillRect(0, 0, 1200, 630);
    x.fillStyle = "rgba(255,255,255,.14)";
    x.beginPath();
    x.arc(1020, 90, 190, 0, 7);
    x.fill();
    x.beginPath();
    x.arc(120, 560, 140, 0, 7);
    x.fill();
    x.fillStyle = "#FFFFFF";
    x.textAlign = "center";
    x.font = "800 54px Inter, sans-serif";
    x.fillText("Lingua Motion", 600, 150);
    x.font = "700 38px Cairo, Inter, sans-serif";
    x.fillText(ar ? "إنجازي في تعلم الإنجليزية" : "My English learning achievement", 600, 222);
    const xp = prefs.get("xp") || 0;
    const streak = (prefs.get("streak") || {}).count || 0;
    x.font = "800 128px Inter, sans-serif";
    x.fillText(num(xp), 600, 398);
    x.font = "700 32px Cairo, Inter, sans-serif";
    x.fillText(
      ar
        ? `${num(streak)} يوم متتالٍ · ${num(mastered)} وحدة متقنة · ${num(reviewed)} مراجعة`
        : `${num(streak)} day streak · ${num(mastered)} mastered units · ${num(reviewed)} reviews`,
      600,
      468
    );
    x.font = "600 27px Inter, sans-serif";
    x.fillStyle = "rgba(255,255,255,.72)";
    x.fillText(new Date().toLocaleDateString(ar ? "ar-EG" : "en-US"), 600, 545);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    if (!blob) throw new Error("canvas");
    const file = new File([blob], "lingua-achievement.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      // مهلة قصيرة حتى لا يعلّق التدفق إن لم تُحسم ورقة المشاركة أبداً
      await Promise.race([
        navigator.share({ files: [file], title: "Lingua Motion" }).catch((e) => {
          if (e?.name !== "AbortError") throw e;
        }),
        new Promise((r) => setTimeout(r, 1500)),
      ]);
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "lingua-achievement.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    toast(ar ? "تم إنشاء بطاقة إنجازك" : "Achievement card created", "ok");
  } catch (e) {
    if (e?.name !== "AbortError") toast(tr("تعذّرت المشاركة الآن", "Sharing failed right now"), "err");
  }
}

async function hydrate(el, info) {
  await ensureSeed();
  const [data, map, cards, notes, sessions] = await Promise.all([
    loadContent(),
    progressMap(),
    cardStats(),
    db.allNotes(),
    db.allSessions(),
  ]);
  if (!el.isConnected) return;

  const read = [...map.values()].filter((r) => r.readAt).length;
  const mastered = [...map.values()].filter((r) => r.status === "mastered").length;
  const realNotes = notes.filter((n) => (n.text || "").trim());
  const reviewed = cards.reviews;
  const unlocked = new Set(unlockedBadges());

  /* XP */
  const fill = el.querySelector("#profile-xp-fill");
  if (fill) requestAnimationFrame(() => (fill.style.transform = `scaleX(${info.pct / 100})`));

  /* المربّعات */
  const tiles = el.querySelector("#profile-tiles");
  if (tiles) {
    tiles.innerHTML = `
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--success);background:var(--success-soft)">${icon("book")}</span>
        <b class="mono">${num(read)}</b>
        <small>${tr("وحدة مقروءة", "units read")}</small>
      </div>
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--accent-strong);background:var(--accent-soft)">${icon("trophy")}</span>
        <b class="mono">${num(mastered)}</b>
        <small>${tr("متقنة", "mastered")}</small>
      </div>
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--primary);background:var(--primary-soft)">${icon("brain")}</span>
        <b class="mono">${num(reviewed)}</b>
        <small>${tr("مراجعة بطاقة", "card reviews")}</small>
      </div>
      <div class="stat-card">
        <span class="stat-card__ico" style="--c:var(--violet);background:var(--violet-soft)">${icon("note")}</span>
        <b class="mono">${num(realNotes.length)}</b>
        <small>${tr("ملاحظة", "notes")}</small>
      </div>`;
  }

  const shareRow = document.createElement("div");
  shareRow.innerHTML = `<button class="btn btn--soft btn--block" id="profile-share" style="margin-block-start:12px">${icon("download")} ${tr("شارك بطاقة إنجازك", "Share your achievement card")}</button>`;
  tiles?.after(shareRow);
  shareRow.querySelector("#profile-share")?.addEventListener("click", () => shareAchievement({ mastered, reviewed, info }));

  const cardsLine = el.querySelector("#profile-cards-line");
  if (cardsLine) {
    cardsLine.textContent = cards.due
      ? tr(`${num(cards.due)} بطاقة مستحقة الآن`, `${num(cards.due)} cards due now`)
      : tr("لا بطاقات مستحقة الآن", "Nothing due right now");
  }

  /* الشارات */
  const badgesHost = el.querySelector("#profile-badges");
  if (badgesHost) {
    const earned = BADGES.filter((b) => unlocked.has(b.id));
    if (!earned.length) {
      badgesHost.innerHTML = `
        <div class="profile-empty">
          ${icon("award")}
          <b>${tr("لم تفتح شارة بعد", "No badges yet")}</b>
          <p>${tr("اقرأ وحدة أو أكمل تدريباً لتبدأ.", "Read a unit or finish a practice to begin.")}</p>
        </div>`;
    } else {
      badgesHost.innerHTML = earned
        .slice(0, 8)
        .map((b) => {
          const [c, bg] = TONES[b.color] || TONES.primary;
          return `<span class="profile-badge" style="--c:${c};--bg:${bg}" title="${esc(tr(b.desc_ar, b.desc_en))}">
            <span class="profile-badge__ico">${icon(b.icon)}</span>
            <b>${esc(tr(b.ar, b.en))}</b>
          </span>`;
        })
        .join("");
    }
  }

  /* الملاحظات */
  const notesHost = el.querySelector("#profile-notes");
  const notesChip = el.querySelector("#profile-notes-count");
  if (notesChip) notesChip.textContent = tr(`${num(realNotes.length)} ملاحظة`, `${num(realNotes.length)} notes`);
  if (notesHost) {
    const list = realNotes.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    notesHost.innerHTML = list.length
      ? list
          .map((n) => {
            const unit = data.byId.get(n.unitId);
            if (!unit) return "";
            return `<article class="profile-note" data-note="${esc(n.unitId)}">
              <div class="profile-note__head">
                <a href="#/unit/${esc(n.unitId)}">${icon("book")} ${esc(pick(unit, "title"))}</a>
                <button class="profile-note__del" type="button" data-del="${esc(n.unitId)}" aria-label="${tr("حذف الملاحظة", "Delete note")}">${icon("trash")}</button>
              </div>
              <p>${esc((n.text || "").trim())}</p>
              <small>${esc(formatDate(n.updatedAt))}</small>
            </article>`;
          })
          .join("")
      : `<div class="profile-empty">
          ${icon("note")}
          <b>${tr("لا ملاحظات بعد", "No notes yet")}</b>
          <p>${tr("افتح أي وحدة واكتب ملاحظتك في تبويب «ملاحظاتي».", "Open any unit and write in the “My notes” tab.")}</p>
          <a class="btn btn--soft" href="#/units">${tr("تصفّح الوحدات", "Browse units")}</a>
        </div>`;

    notesHost.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const unitId = btn.dataset.del;
        const unit = data.byId.get(unitId);
        const ok = await confirmSheet({
          title: tr("حذف هذه الملاحظة؟", "Delete this note?"),
          body: tr(
            `ستُحذف ملاحظتك من وحدة «${pick(unit, "title")}».`,
            `Your note will be removed from “${pick(unit, "title")}”.`
          ),
          ok: tr("حذف", "Delete"),
          cancel: tr("إلغاء", "Cancel"),
          danger: true,
        });
        if (!ok) return;
        await db.saveNote(unitId, "");
        btn.closest(".profile-note")?.remove();
        toast(tr("تم حذف الملاحظة", "Note deleted"), "ok");
        if (notesChip) {
          const left = notesHost.querySelectorAll(".profile-note").length;
          notesChip.textContent = tr(`${num(left)} ملاحظة`, `${num(left)} notes`);
        }
      });
    });
  }

  /* آخر نشاط */
  const last = sessions.reduce((max, s) => Math.max(max, s.at || 0), 0);
  if (last) {
    const sub = el.querySelector(".profile-sub");
    if (sub) {
      const base = prefs.get("name") || tr("متعلّم لغوي", "Language learner");
      sub.textContent = `${base} · ${tr("آخر نشاط", "last active")} ${formatDate(last, true)}`;
    }
  }

  el.querySelectorAll(".progress__fill").forEach((f) => f.classList.add("is-ready"));
}

function formatDate(ts, short = false) {
  if (!ts) return "";
  try {
    return new Intl.DateTimeFormat(getLang() === "ar" ? "ar" : "en", short ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" }).format(new Date(ts));
  } catch {
    return "";
  }
}
