/* كشف تسربات WAAPI: عناصر عليها أكثر من حركة لنفس الخاصية، وإطارات أولى مرئية قبل وقتها */
for (let n = 1; n <= 12; n++) {
  const nn = String(n).padStart(2, "0");
  const s = (await import(`../animations/unit-${nn}.js`)).default;
  const byTarget = new Map();
  for (const st of s.steps || []) {
    const props = new Set();
    for (const kf of st.keyframes || []) {
      for (const k of Object.keys(kf)) {
        if (k !== "offset" && k !== "easing") props.add(k);
      }
    }
    if (!byTarget.has(st.target)) byTarget.set(st.target, []);
    byTarget.get(st.target).push({ at: st.at, props: [...props], fill: st.options?.fill || "both", first: st.keyframes?.[0] || {} });
  }
  for (const [target, list] of byTarget) {
    if (list.length < 2) continue;
    // خاصية مشتركة بين أكثر من خطوة على نفس العنصر؟
    const seen = new Map();
    for (const step of list) {
      for (const p of step.props) {
        if (seen.has(p) && !(seen.get(p).fill === "forwards" || step.fill === "forwards")) {
          console.log(
            `unit-${nn} OVERLAP ${target} prop=${p}: at=${seen.get(p).at}(fill=${seen.get(p).fill}) ثم at=${step.at}(fill=${step.fill}) first=${JSON.stringify(step.first)}`
          );
        }
        seen.set(p, step);
      }
    }
  }
  // إطار أول مرئي عند at>0.5 مع opacity>0 (يظهر مبكراً بسبب fill backwards)
  for (const st of s.steps || []) {
    const first = st.keyframes?.[0] || {};
    const fill = st.options?.fill || "both";
    if (st.at > 0.5 && fill !== "forwards" && typeof first.opacity === "number" && first.opacity > 0) {
      console.log(`unit-${nn} EARLY-VISIBLE at=${st.at} target=${st.target} firstOpacity=${first.opacity}`);
    }
  }
}
console.log("done");
