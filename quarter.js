// ===================================================================
//  🗓️ בדיקת רבעון: טקס כספי של 20 דקות אחת לשלושה חודשים. כלי לימוד בלבד.
//  התאריכים והסימונים נשמרים בדפדפן בלבד.
// ===================================================================
TITLES.quarter = "בדיקת רבעון";

const QUARTER_STEPS = [
  ["עדכנו שווי נקי: כמה יש, כמה חייבים, ומה השתנה מאז הפעם הקודמת.", "#finance", "תמונת מצב כספית"],
  ["בדקו שההפקדות האוטומטיות לחיסכון ולהשקעה אכן יצאו בכל חודש.", "#charter", "החוקה האישית שלי"],
  ["עברו על דף החשבון: מנויים וחיובים קבועים שאפשר לבטל.", "#money/budget", "מתכנן תקציב"],
  ["בדקו שאין חוב יקר חדש, ושכרית הביטחון עדיין מכסה 3 עד 6 חודשי הוצאות.", "#ladder", "סולם הכסף"],
  ["קראו שוב את החוקה האישית שלכם: האם עמדתם בה גם כשהשוק זז?", "#charter", "החוקה האישית שלי"],
  ["הגדירו יעד אחד לרבעון הבא, קטן ומדיד (למשל להעלות הפקדה ב-200 ₪).", "", ""]
];
const quarterLoad = () => { try { return JSON.parse(localStorage.getItem("ia-quarter")) || { last: null, hist: [], cur: {} }; } catch (e) { return { last: null, hist: [], cur: {} }; } };
const quarterSave = d => { try { localStorage.setItem("ia-quarter", JSON.stringify(d)); } catch (e) { /* ignore */ } };

Routes.quarter = function () {
  const d = quarterLoad();
  d.cur = d.cur || {}; d.hist = d.hist || [];
  const days = d.last ? Math.floor((Date.now() - d.last) / 86400000) : null;
  const status = d.last === null ? "עוד לא עשיתם בדיקת רבעון."
    : days >= 90 ? `עברו ${days} ימים מהבדיקה האחרונה: הגיע הזמן.`
    : `הבדיקה האחרונה הייתה לפני ${days} ימים. הבאה בעוד כ-${90 - days} ימים.`;
  app().innerHTML = `
    <h1>🗓️ בדיקת רבעון</h1>
    <p class="muted">עשרים דקות אחת לשלושה חודשים מספיקות כדי לשמור על הכיוון: לא להסתכל כל יום, אבל גם לא לשכוח לגמרי. זה כלי לימוד: אתם קובעים מה חשוב לכם.</p>
    <section class="card" aria-live="polite"><p><b>${status}</b></p>${d.hist.length ? `<p class="small muted">בדיקות שנעשו: ${d.hist.length}. האחרונות: ${d.hist.slice(-3).map(t => new Date(t).toLocaleDateString("he-IL")).join(", ")}</p>` : ""}</section>
    <section class="card mt"><h2>הצעדים</h2>
      ${QUARTER_STEPS.map((s, i) => `<label class="choice"><input type="checkbox" data-i="${i}" ${d.cur[i] ? "checked" : ""}><span><b>${esc(s[0])}</b>${s[1] ? `<span class="small"><a href="${s[1]}">${esc(s[2])} ←</a></span>` : ""}</span></label>`).join("")}
      <div class="row mt"><button type="button" class="btn" id="qDone">סיימתי את בדיקת הרבעון</button><button type="button" class="btn ghost" id="qReset">איפוס סימונים</button></div>
      <p id="qMsg" class="small muted" aria-live="polite"></p></section>
    <p class="small muted mt">הכלי לימודי בלבד ואינו ייעוץ פיננסי. הנתונים נשמרים בדפדפן שלכם בלבד.</p>`;
  document.querySelectorAll("input[data-i]").forEach(c => c.onchange = () => {
    if (c.checked) d.cur[c.dataset.i] = 1; else delete d.cur[c.dataset.i];
    quarterSave(d);
  });
  document.getElementById("qDone").onclick = () => {
    const n = Object.keys(d.cur).length;
    if (n < QUARTER_STEPS.length) { document.getElementById("qMsg").textContent = `סימנתם ${n} מתוך ${QUARTER_STEPS.length}. אפשר לסיים גם כך, אבל כדאי להשלים.`; }
    d.last = Date.now(); d.hist.push(d.last); d.hist = d.hist.slice(-12); d.cur = {};
    quarterSave(d);
    if (window.toast) toast("בדיקת הרבעון נשמרה");
    Routes.quarter();
  };
  document.getElementById("qReset").onclick = () => { d.cur = {}; quarterSave(d); Routes.quarter(); };
};

// תזכורת בדף הבית כשעברו 90 יום מהבדיקה האחרונה (ורק אחרי שנעשתה בדיקה ראשונה)
window.quarterReminder = function (el) {
  if (!el) return;
  const d = quarterLoad();
  if (!d.last || (Date.now() - d.last) / 86400000 < 90) return;
  el.insertAdjacentHTML("beforeend", `<a class="card health-banner" href="#quarter"><span aria-hidden="true" style="font-size:1.6rem">🗓️</span><span><b>הגיע הזמן לבדיקת רבעון</b><br><span class="small muted">עשרים דקות לעדכון שווי נקי, הפקדות ויעד לרבעון הבא.</span></span><span class="btn">לבדיקה ←</span></a>`);
};
