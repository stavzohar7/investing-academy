// ===================================================================
//  שכבת "וואו" ויזואלית: מגרש משחקים אינטראקטיבי בהירו, קונפטי, וחשיפה בגלילה.
//  הכול מכבד prefers-reduced-motion. התוכן לימודי בלבד.
// ===================================================================
const REDUCED = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- קונפטי ----------
window.confetti = function (n = 110) {
  if (REDUCED()) return;
  const c = document.createElement("canvas");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.appendChild(c);
  const ctx = c.getContext("2d"), W = c.width = innerWidth, H = c.height = innerHeight;
  const colors = ["#2dd4bf", "#3b6bd6", "#f2c14e", "#ef6f6c", "#a78bfa", "#34d399"];
  const ps = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 3, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, col: colors[(Math.random() * colors.length) | 0] }));
  let t = 0;
  (function frame() {
    t++; ctx.clearRect(0, 0, W, H);
    ps.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); ctx.restore(); });
    if (t < 140) requestAnimationFrame(frame); else c.remove();
  })();
};

// ---------- חשיפה בגלילה ----------
window.revealOnScroll = function () {
  if (REDUCED() || !("IntersectionObserver" in window)) return;
  const els = [...document.querySelectorAll("#app .card, #app .tile, #app .world, #app .part-card, #app .hub-head")].filter(e => e.getBoundingClientRect().top > innerHeight * 0.9);
  if (!els.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => { e.classList.add("reveal"); io.observe(e); });
};

// ---------- מגרש המשחקים: מה זמן עושה לכסף ----------
function playSeries(monthly, years, ret) {
  const r = Math.pow(1 + ret, 1 / 12) - 1, pts = [{ y: 0, tot: 0, dep: 0 }];
  let b = 0, dep = 0;
  for (let y = 1; y <= years; y++) { for (let m = 0; m < 12; m++) { b = (b + monthly) * (1 + r); dep += monthly; } pts.push({ y, tot: b, dep }); }
  return pts;
}
window.heroPlayHtml = function () {
  return `<div class="play" id="heroPlay" aria-labelledby="playT">
    <div class="play-h" id="playT">⏳ תראו מה זמן עושה</div>
    <div class="play-num"><span id="pNum">0</span> <small>₪</small></div>
    <div class="play-sub" aria-live="polite">אחרי <b id="pYears">30</b> שנים · הפקדתם <b id="pDep">0</b> ₪ · הריבית הוסיפה <b id="pGain" class="gain">0</b> ₪</div>
    <svg class="play-chart" id="pChart" viewBox="0 0 300 110" preserveAspectRatio="none" role="img" aria-label="גרף צמיחה של החיסכון לאורך השנים"></svg>
    <div class="play-ctl"><label for="pM">הפקדה חודשית: <b id="pML">1,000 ₪</b></label><input id="pM" type="range" min="100" max="5000" step="100" value="1000"></div>
    <div class="play-ctl"><label for="pY">שנים: <b id="pYL">30</b></label><input id="pY" type="range" min="5" max="40" step="1" value="30"></div>
    <p class="play-note">הדגמה לימודית: 5% בשנה קבוע, בלי מס ואינפלציה. לא תחזית ולא המלצה.</p></div>`;
};
window.initHeroPlay = function () {
  const root = document.getElementById("heroPlay"); if (!root) return;
  const M = document.getElementById("pM"), Y = document.getElementById("pY"), svg = document.getElementById("pChart"), num = document.getElementById("pNum");
  let shown = 0, raf = 0;
  const tween = target => {
    cancelAnimationFrame(raf);
    if (REDUCED()) { shown = target; num.textContent = fmt(Math.round(target)); return; }
    const from = shown, t0 = performance.now(), D = 550;
    const step = now => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); shown = from + (target - from) * e; num.textContent = fmt(Math.round(shown)); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    clearTimeout(tween.t); tween.t = setTimeout(() => { shown = target; num.textContent = fmt(Math.round(target)); }, D + 80);   // גיבוי אם הדפדפן משהה אנימציות
  };
  const draw = () => {
    const m = +M.value, y = +Y.value, pts = playSeries(m, y, 0.05), last = pts[pts.length - 1];
    document.getElementById("pML").textContent = fmt(m) + " ₪"; document.getElementById("pYL").textContent = y;
    document.getElementById("pYears").textContent = y; document.getElementById("pDep").textContent = fmt(Math.round(last.dep)); document.getElementById("pGain").textContent = fmt(Math.round(last.tot - last.dep));
    const W = 300, H = 110, max = last.tot || 1, X = p => p.y / y * W, Yp = v => H - 4 - v / max * (H - 12);
    const line = k => pts.map((p, i) => `${i ? "L" : "M"}${X(p).toFixed(1)},${Yp(p[k]).toFixed(1)}`).join(" ");
    const area = k => `${line(k)} L${W},${H} L0,${H} Z`;
    svg.innerHTML = `<defs><linearGradient id="pgT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2dd4bf" stop-opacity=".55"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></linearGradient></defs>
      <path d="${area("tot")}" fill="url(#pgT)"/><path d="${line("tot")}" fill="none" stroke="#5eead4" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
      <path d="${area("dep")}" fill="rgba(255,255,255,.14)"/><path d="${line("dep")}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.4" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>`;
    tween(last.tot);
  };
  M.addEventListener("input", draw); Y.addEventListener("input", draw);
  draw();
};

// ---------- טבעת התקדמות ----------
window.ringHtml = function (pct) {
  const p = Math.round(pct * 100);
  return `<div class="ring" role="img" aria-label="${p}% הושלמו"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="ring-bg" cx="18" cy="18" r="15.9" pathLength="100"/><circle class="ring-fg" cx="18" cy="18" r="15.9" pathLength="100" stroke-dasharray="${p} 100"/></svg><span class="ring-t">${p}%</span></div>`;
};

// ---------- חיבור: אחרי כל מעבר דף ----------
(function () {
  const orig = window.addEventListener;
  window.addEventListener("hashchange", () => setTimeout(() => window.revealOnScroll && revealOnScroll(), 60));
  window.addEventListener("load", () => setTimeout(() => window.revealOnScroll && revealOnScroll(), 200));
})();
