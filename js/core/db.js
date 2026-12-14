/* ==========================================================================
   Lingua — Database (Dexie + fallback)
   IndexedDB عبر Dexie لتخزين التقدّم والملاحظات والبطاقات، مع بديل بسيط
   في localStorage لو لم يُحمّل Dexie (أول زيارة بدون إنترنت).
   ========================================================================== */

const SCHEMA_VERSION = 1;
const TABLES = {
  progress: "unitId, status, updatedAt",
  cards: "id, unitId, due, box",
  notes: "unitId, updatedAt",
  sessions: "++id, day, unitId, at",
  meta: "key",
};

/* --------------------------- بديل localStorage --------------------------- */
function fallback() {
  const K = "lingua.fb.v1";
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(K) || "{}");
    } catch {
      return {};
    }
  };
  const write = (db) => {
    try {
      localStorage.setItem(K, JSON.stringify(db));
    } catch {}
  };
  const arr = (db, t) => (Array.isArray(db[t]) ? db[t] : (db[t] = []));
  return {
    name: "localStorage",
    async all(t) {
      return arr(read(), t).slice();
    },
    async get(t, key) {
      return arr(read(), t).find((r) => r.unitId === key || r.id === key || r.key === key);
    },
    async put(t, row) {
      const db = read();
      const list = arr(db, t);
      const key = row.unitId ?? row.id ?? row.key;
      const i = list.findIndex((r) => (r.unitId ?? r.id ?? r.key) === key);
      if (i >= 0) list[i] = row;
      else list.push(row);
      write(db);
      return row;
    },
    async del(t, key) {
      const db = read();
      db[t] = arr(db, t).filter((r) => (r.unitId ?? r.id ?? r.key) !== key);
      write(db);
    },
    async clearAll() {
      localStorage.removeItem(K);
    },
  };
}

/* ------------------------------- التهيئة ------------------------------- */
let dexie = null;

function hasDexie() {
  return typeof window !== "undefined" && typeof window.Dexie !== "undefined";
}

function initDexie() {
  const d = new window.Dexie("lingua");
  d.version(SCHEMA_VERSION).stores(TABLES);
  return d;
}

/* ---------------------------- واجهة موحّدة ---------------------------- */
class DB {
  constructor() {
    this.kind = "pending";
    this._ready = null;
    this.fb = fallback();
  }

  ready() {
    if (!this._ready) {
      this._ready = (async () => {
        if (hasDexie()) {
          try {
            dexie = initDexie();
            await dexie.open();
            this.kind = "dexie";
            return this;
          } catch (e) {
            console.warn("[db] Dexie unavailable, using fallback", e);
          }
        }
        // انتظار قصير: قد يكون سكربت Dexie مازال قيد التحميل
        for (let i = 0; i < 6 && !hasDexie(); i++) {
          await new Promise((r) => setTimeout(r, 120));
        }
        if (hasDexie()) {
          try {
            dexie = initDexie();
            await dexie.open();
            this.kind = "dexie";
            return this;
          } catch {}
        }
        this.kind = "localStorage";
        return this;
      })();
    }
    return this._ready;
  }

  /* ----- التقدّم ----- */
  async getProgress(unitId) {
    await this.ready();
    if (this.kind === "dexie") return (await dexie.progress.get(unitId)) || null;
    return (await this.fb.get("progress", unitId)) || null;
  }

  async allProgress() {
    await this.ready();
    if (this.kind === "dexie") return dexie.progress.toArray();
    return this.fb.all("progress");
  }

  async saveProgress(row) {
    await this.ready();
    const data = { ...row, updatedAt: Date.now() };
    if (this.kind === "dexie") return dexie.progress.put(data);
    return this.fb.put("progress", data);
  }

  /* ----- الملاحظات ----- */
  async getNote(unitId) {
    await this.ready();
    if (this.kind === "dexie") return (await dexie.notes.get(unitId)) || null;
    return (await this.fb.get("notes", unitId)) || null;
  }

  async saveNote(unitId, text) {
    await this.ready();
    const row = { unitId, text, updatedAt: Date.now() };
    if (this.kind === "dexie") return dexie.notes.put(row);
    return this.fb.put("notes", row);
  }

  async allNotes() {
    await this.ready();
    if (this.kind === "dexie") return dexie.notes.toArray();
    return this.fb.all("notes");
  }

  /* ----- البطاقات (SM-2) ----- */
  async allCards() {
    await this.ready();
    if (this.kind === "dexie") return dexie.cards.toArray();
    return this.fb.all("cards");
  }

  async putCard(card) {
    await this.ready();
    if (this.kind === "dexie") return dexie.cards.put(card);
    return this.fb.put("cards", card);
  }

  /** إدخال دفعة بطاقات (الاستيراد/الإنشاء الأول) */
  async putCards(cards) {
    await this.ready();
    const rows = Array.isArray(cards) ? cards : [];
    if (this.kind === "dexie") return dexie.cards.bulkPut(rows);
    for (const row of rows) await this.fb.put("cards", row);
    return rows.length;
  }

  async putNotes(rows) {
    await this.ready();
    for (const row of Array.isArray(rows) ? rows : []) {
      if (!row?.unitId) continue;
      if (this.kind === "dexie") await dexie.notes.put(row);
      else await this.fb.put("notes", row);
    }
  }

  async deleteCard(id) {
    await this.ready();
    if (this.kind === "dexie") return dexie.cards.delete(id);
    return this.fb.del("cards", id);
  }

  /* ----- الجلسات (للإحصائيات) ----- */
  async logSession(session = {}) {
    await this.ready();
    const { id, ...rest } = session;
    const row = { at: Date.now(), ...rest };
    if (this.kind === "dexie") return dexie.sessions.add(row);
    return this.fb.put("sessions", { id: `s${row.at}${Math.random().toString(36).slice(2, 6)}`, ...row });
  }

  async allSessions() {
    await this.ready();
    if (this.kind === "dexie") return dexie.sessions.toArray();
    return this.fb.all("sessions");
  }

  /* ----- بيانات وصفية ----- */
  async getMeta(key, fallbackValue = null) {
    await this.ready();
    if (this.kind === "dexie") {
      const row = await dexie.meta.get(key);
      return row ? row.value : fallbackValue;
    }
    const row = await this.fb.get("meta", key);
    return row ? row.value : fallbackValue;
  }

  async setMeta(key, value) {
    await this.ready();
    if (this.kind === "dexie") return dexie.meta.put({ key, value });
    return this.fb.put("meta", { key, value });
  }

  /* ----- تصدير/حذف ----- */
  async exportAll() {
    await this.ready();
    return {
      app: "lingua",
      version: 1,
      kind: this.kind,
      progress: await this.allProgress(),
      notes: await this.allNotes(),
      cards: await this.allCards(),
      sessions: await this.allSessions(),
      exportedAt: new Date().toISOString(),
    };
  }

  /** استيراد نسخة احتياطية — دمج آمن بدون حذف الموجود */
  async importAll(doc = {}) {
    await this.ready();
    const progress = Array.isArray(doc.progress) ? doc.progress : [];
    const notes = Array.isArray(doc.notes) ? doc.notes : [];
    const cards = Array.isArray(doc.cards) ? doc.cards : [];
    const sessions = Array.isArray(doc.sessions) ? doc.sessions : [];

    for (const row of progress) {
      if (!row?.unitId) continue;
      await this.saveProgress(row);
    }
    await this.putNotes(notes);
    if (cards.length) await this.putCards(cards);
    for (const session of sessions.slice(0, 500)) {
      if (!session?.at) continue;
      await this.logSession(session);
    }
    return {
      progress: progress.length,
      notes: notes.length,
      cards: cards.length,
      sessions: sessions.length,
    };
  }

  async clearAll() {
    await this.ready();
    if (this.kind === "dexie") {
      await Promise.all([dexie.progress.clear(), dexie.notes.clear(), dexie.cards.clear(), dexie.sessions.clear(), dexie.meta.clear()]);
      return;
    }
    await this.fb.clearAll();
  }
}

export const db = new DB();
