/* ==========================================================================
   Lingua — SVG Icons
   أيقونات مكتوبة يدوياً (stroke 1.8، 24x24، currentColor) — بدون أي مكتبة
   ========================================================================== */

const P = {
  home: '<path d="M3.5 10.4 12 3.7l8.5 6.7V19a1.6 1.6 0 0 1-1.6 1.6h-3.6v-5.3H8.7v5.3H5.1A1.6 1.6 0 0 1 3.5 19z"/>',
  book: '<path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H19a1 1 0 0 1 1 1v13.4"/><path d="M4 5.2v13.6A2.2 2.2 0 0 0 6.2 21H20"/><path d="M8 8h8M8 11.5h5"/>',
  cards: '<rect x="3" y="6.5" width="11" height="14" rx="2.4"/><path d="M17 4.6h.4A2.6 2.6 0 0 1 20 7.2v10.6a2.6 2.6 0 0 1-1.4 2.3"/><path d="M7 11.5h3.5M7 15h2.2"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-4M12.2 16V8.5M16.4 16v-6M20.4 16v-2.4"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.2a7.4 7.4 0 0 1 14.4 0"/>',
  search: '<circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.2 4.2"/>',
  moon: '<path d="M20 14.4A8.2 8.2 0 0 1 9.6 4 8.6 8.6 0 1 0 20 14.4Z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6"/>',
  monitor: '<rect x="3" y="4.5" width="18" height="12" rx="2.4"/><path d="M9 20.5h6M12 16.5v4"/>',
  play: '<path d="M8.4 5.6v12.8l10.2-6.4z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.6"/>',
  check: '<path d="m4.8 12.6 4.6 4.6L19.4 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrowRight: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19.5 12h-15M10.5 18l-6-6 6-6"/>',
  flame: '<path d="M12 21c3.8 0 6.4-2.4 6.4-5.9 0-4.6-4.4-6.7-4.4-11.1-2.6 1-4 3.4-4 5.6-1-.6-1.6-1.7-1.8-2.8C6.4 8.4 5.6 10.6 5.6 13c0 4.4 3 8 6.4 8Z"/><path d="M12 21c1.6 0 2.8-1.2 2.8-2.8 0-1.9-1.8-2.6-1.8-4.6-1.2.6-1.8 1.9-1.8 3 0 .9-.5 1.4-1 1.4"/>',
  star: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z"/>',
  sparkles: '<path d="M12 3.2 13.6 8l4.8 1.6-4.8 1.6L12 16l-1.6-4.8L5.6 9.6 10.4 8z"/><path d="M18.4 15.2l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  settings: '<circle cx="12" cy="12" r="3.1"/><path d="M19.6 14.4a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3.1a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1A2 2 0 1 1 7.1 3.7l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V2.4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  download: '<path d="M12 3.6v11.2M7.4 10.6 12 15.2l4.6-4.6"/><path d="M4.6 17.2v1.4A2.2 2.2 0 0 0 6.8 20.8h10.4a2.2 2.2 0 0 0 2.2-2.2v-1.4"/>',
  wifiOff: '<path d="M3 3l18 18"/><path d="M8.6 15.4a5 5 0 0 1 6.8 0"/><path d="M5 11.8a10.4 10.4 0 0 1 3.2-1.9M15.4 9.6a10.4 10.4 0 0 1 3.6 2.2"/><path d="M2.2 8.6A15.4 15.4 0 0 1 7 6M12.6 5.2a15.6 15.6 0 0 1 9.2 3.4"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3 1.8"/>',
  chevronRight: '<path d="m9.5 6 6 6-6 6"/>',
  chevronLeft: '<path d="m14.5 6-6 6 6 6"/>',
  chevronDown: '<path d="m6 9.5 6 6 6-6"/>',
  volume: '<path d="M11 5.2 6.6 8.8H3.4v6.4h3.2L11 18.8z"/><path d="M15.4 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/>',
  mic: '<rect x="9" y="2.6" width="6" height="11" rx="3"/><path d="M5.2 11a6.8 6.8 0 0 0 13.6 0M12 17.8V21M8.6 21h6.8"/>',
  note: '<path d="M6 3.6h8.6L19.4 8.4V20a1.4 1.4 0 0 1-1.4 1.4H6A1.4 1.4 0 0 1 4.6 20V5A1.4 1.4 0 0 1 6 3.6Z"/><path d="M14 3.8v4.8h5M8 12h8M8 15.6h5"/>',
  target: '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  trophy: '<path d="M8 4.6h8v3.8a4 4 0 0 1-8 0z"/><path d="M8 6H4.8v1.4A3.2 3.2 0 0 0 8 10.6M16 6h3.2v1.4a3.2 3.2 0 0 1-3.2 3.2"/><path d="M12 12.4v3.4M8.6 20.4h6.8M9.4 20.4v-2.6h5.2v2.6"/>',
  refresh: '<path d="M20 11.6a8 8 0 1 0-2.4 5.6"/><path d="M20 4.6v6.4h-6.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h11"/>',
  lock: '<rect x="4.6" y="10.4" width="14.8" height="10" rx="2.4"/><path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6"/>',
  grid: '<rect x="4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.6"/>',
  list: '<path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h11"/><circle cx="4.4" cy="6.5" r="1.1" fill="currentColor"/><circle cx="4.4" cy="12" r="1.1" fill="currentColor"/><circle cx="4.4" cy="17.5" r="1.1" fill="currentColor"/>',
  trash: '<path d="M4.6 6.6h14.8M9.2 6.6V4.8A1.2 1.2 0 0 1 10.4 3.6h3.2a1.2 1.2 0 0 1 1.2 1.2v1.8"/><path d="M6.4 6.6l.8 12a1.6 1.6 0 0 0 1.6 1.5h6.4a1.6 1.6 0 0 0 1.6-1.5l.8-12"/><path d="M10 10.5v6M14 10.5v6"/>',
  edit: '<path d="M4.5 19.5h4l10.2-10.2a2.2 2.2 0 0 0-3.1-3.1L5.4 16.4z"/><path d="M13.8 8.1l3.1 3.1"/>',
  upload: '<path d="M12 20.4V8.6M7.4 12.8 12 8.2l4.6 4.6"/><path d="M4.6 4.6h14.8"/>',
  info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4"/><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none"/>',
  calendar: '<rect x="3.6" y="5.2" width="16.8" height="15.2" rx="2.6"/><path d="M3.6 9.6h16.8M8 3.4v3.4M16 3.4v3.4"/><path d="M7.6 13h2M11 13h2M14.4 13h2M7.6 16.4h2M11 16.4h2"/>',
  award: '<circle cx="12" cy="9" r="5.4"/><path d="M8.4 13.4 7 21l5-3 5 3-1.4-7.6"/><path d="m12 6.4 1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2L8.8 8.7l2.2-.3z"/>',
  headphones: '<path d="M4.4 14v-2a7.6 7.6 0 0 1 15.2 0v2"/><rect x="3.2" y="13.4" width="4.6" height="7.2" rx="2.2"/><rect x="16.2" y="13.4" width="4.6" height="7.2" rx="2.2"/>',
  chevronUp: '<path d="m6 14.5 6-6 6 6"/>',
  bolt: '<path d="M13.2 2.8 4.8 13.4h5.6L9.8 21l8.4-10.8h-5.6z"/>',
  brain: '<path d="M9.4 4.4a3 3 0 0 0-4 2.8 3.2 3.2 0 0 0-1.8 5.4 3.4 3.4 0 0 0 2 5.4 3 3 0 0 0 4.2 2.2V4.9a3 3 0 0 0-.4-.5z"/><path d="M14.6 4.4a3 3 0 0 1 4 2.8 3.2 3.2 0 0 1 1.8 5.4 3.4 3.4 0 0 1-2 5.4 3 3 0 0 1-4.2 2.2V4.9a3 3 0 0 1 .4-.5z"/>',
  globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.6 12h16.8M12 3.4c2.4 2.4 3.6 5.4 3.6 8.6S14.4 18.2 12 20.6C9.6 18.2 8.4 15.2 8.4 12S9.6 5.8 12 3.4z"/>',
};

/** يرجع String فيه <svg> جاهز */
export function icon(name, cls = "") {
  const d = P[name] || P.sparkles;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
    ${cls ? `class="${cls}"` : ""}>${d}</svg>`;
}

/** نسخة آمنة للاستخدام في HTML مع aria-hidden */
export const icons = P;
