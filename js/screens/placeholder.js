/* ==========================================================================
   Lingua — Placeholder Screen
   شاشة مؤقتة أنيقة للشاشات التي تُنجَز في المراحل التالية
   ========================================================================== */

import { icon } from "../icons.js";
import { t } from "../core/i18n.js";

export function placeholderScreen({ iconName = "sparkles", title = "", phase = 2, params = {} } = {}) {
  const el = document.createElement("div");
  el.className = "page";
  const unitLine = params?.id
    ? `<p class="text-muted" style="margin-top:6px">unit: <span class="mono">${params.id}</span></p>`
    : "";
  el.innerHTML = `
    <div class="soon">
      <div class="soon__art anim-float">${icon(iconName)}</div>
      <h1 style="font-size:1.35rem">${title || t("soon.title")}</h1>
      <p class="text-muted" style="max-width:34ch">${t("soon.body")}</p>
      ${unitLine}
      <span class="chip chip--primary">${t("soon.title")} · Phase ${phase}</span>
      <a class="btn btn--soft" href="#/home">${t("nav.home")}</a>
    </div>
  `;
  return el;
}
