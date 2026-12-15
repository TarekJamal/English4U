/* ==========================================================================
   Lingua FX — مؤثرات صوتية خفيفة مشتركة (Web Audio API)
   نواة صوتية واحدة يستعملها مشغّل مكتبة Demo ومشغّل التطبيق معاً:
   سياق كسول عند أول تفاعل، نبضة (blip)، رنين إتمام (chime)،
   وWhoosh سينمائي. كل الفشل مُحتوى — المشهد يعمل بصرياً دائماً.
   ========================================================================== */

/**
 * @param {{lite?: boolean}} [opts] lite=True يعطّل إنشاء السياق (وضع البيانات المقللة)
 * @returns {{ensure:Function, resume:Function, blip:Function, chime:Function, whoosh:Function, setMuted:Function, close:Function}}
 */
export function createFx({ lite = false } = {}) {
  let ctx = null;
  let master = null;
  let muted = false;

  const ensure = () => {
    if (ctx || lite) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(ctx.destination);
    } catch {
      ctx = null;
    }
  };

  const resume = () => {
    ensure();
    try {
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    } catch {}
  };

  const blip = (freq = 740, dur = 0.035, vol = 0.06) => {
    if (!ctx || muted) return;
    try {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch {}
  };

  const chime = () => {
    if (!ctx || muted) return;
    blip(1318.5, 0.5, 0.11);
    setTimeout(() => blip(1975.5, 0.6, 0.09), 95);
  };

  const whoosh = () => {
    if (!ctx || muted || lite) return;
    try {
      const t = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.35);
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1.1;
      bp.frequency.setValueAtTime(420, t);
      bp.frequency.exponentialRampToValueAtTime(1900, t + 0.28);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.15, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(master);
      src.start(t);
    } catch {}
  };

  const setMuted = (m) => {
    muted = !!m;
    if (master) master.gain.value = muted ? 0 : 0.9;
  };

  const close = () => {
    try {
      if (ctx) ctx.close();
    } catch {}
    ctx = null;
    master = null;
  };

  return { ensure, resume, blip, chime, whoosh, setMuted, close };
}
