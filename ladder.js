// ===================================================================
//  🪜 סולם הכסף: באיזה שלב אתם, ומה הצעד הבא. כלי לימוד בלבד.
//  הסדר הוא מסגרת חשיבה נפוצה ולא המלצה אישית: מצבים מסוימים (למשל הטבה מהמעסיק) משנים אותו.
//  הסימונים נשמרים בדפדפן בלבד.
// ===================================================================
TITLES.ladder = "סולם הכסף";

const LADDER = [
  { t: "קרן חירום קטנה", q: "יש לי לפחות חודש הוצאות בצד, בנפרד מהחשבון השוטף.", why: "הוצאה פתאומית (תיקון, מחשב שמתקלקל) לא תכניס אתכם לחוב. זה הצעד הראשון, לפני כל השאר.", link: ["#money/goal", "מחשבון כרית ביטחון"] },
  { t: "בלי חוב יקר", q: "אין לי מינוס קבוע, חוב בכרטיס אשראי או הלוואה צרכנית בריבית גבוהה.", why: "סגירת חוב בריבית גבוהה היא כמו תשואה בטוחה בגובה הריבית. אין השקעה שאפשר לסמוך עליה כך.", link: ["#money/debt", "מחשבון חובות"] },
  { t: "פנסיה וקרן השתלמות בבדיקה", q: "בדקתי בתלוש שמופרש לי לפנסיה (ולקרן השתלמות, אם יש) ושההפרשות אכן נכנסות.", why: "הפרשות המעסיק הן חלק מהשכר שלכם. בדיקה אחת בשנה מונעת טעויות ובלבולים.", link: ["#lesson/lf-3", "שיעור: מטרות, שווי נקי ופנסיה"] },
  { t: "כרית ביטחון מלאה", q: "יש לי 3 עד 6 חודשי הוצאות בצד, נגישים ולא במניות.", why: "היא מונעת מכירה של השקעות בזמן ירידה, בדיוק כשהן נמוכות.", link: ["#money/goal", "מחשבון כרית ביטחון"] },
  { t: "הפקדה קבועה להשקעה לטווח ארוך", q: "קבעתי הפקדה חודשית אוטומטית להשקעה לטווח ארוך, ויש לי כללים כתובים.", why: "הפקדה קבועה פותרת את שאלת התזמון, והכללים הכתובים עוזרים בזמן ירידה.", link: ["#charter", "החוקה האישית שלי"] },
  { t: "מטרות בינוניות מתוקצבות", q: "יש לי קופה נפרדת לכל מטרה של 1 עד 7 שנים (רכב, לימודים, הון עצמי), עם סכום ותאריך.", why: "כסף למטרה קרובה לא שייך לנכסים שיכולים לרדת בחדות לפני שצריך אותו.", link: ["#money/horizon", "כלי אופק וכלי"] },
  { t: "מגדילים ומחדדים", q: "אני בודק פעם בשנה: שיעור החיסכון, עלויות, ומחפש דרכים להגדיל הכנסה.", why: "כשהבסיס יציב, ההשפעה הגדולה היא על ההכנסה ועל העלויות שאתם משלמים.", link: ["#health", "בדיקת בריאות פיננסית"] }
];
const ladderLoad = () => { try { return JSON.parse(localStorage.getItem("ia-ladder")) || {}; } catch (e) { return {}; } };

Routes.ladder = function () {
  const st = ladderLoad();
  const draw = () => {
    const cur = LADDER.findIndex((_, i) => !st[i]);
    const doneN = LADDER.filter((_, i) => st[i]).length;
    document.getElementById("ldSum").innerHTML = cur < 0
      ? `<b>🎉 סימנתם את כל השלבים.</b> הצעד הבא הוא לשמור על ההרגלים ולבדוק אותם פעם בשנה.`
      : `אתם בשלב <b>${cur + 1} מתוך ${LADDER.length}</b>: ${esc(LADDER[cur].t)}. <a href="${LADDER[cur].link[0]}">${esc(LADDER[cur].link[1])} ←</a>`;
    document.getElementById("ldBar").style.width = Math.round(doneN / LADDER.length * 100) + "%";
    document.querySelectorAll(".rung").forEach((el, i) => {
      el.classList.toggle("done", !!st[i]);
      el.classList.toggle("now", i === cur);
      el.querySelector(".rung-s").textContent = st[i] ? "✅" : i === cur ? "👉" : "⬜";
    });
  };
  app().innerHTML = `
    <h1>🪜 סולם הכסף</h1>
    <p class="muted">שבעה שלבים בסדר שמקובל ללמד: קודם בסיס, אחר כך השקעה. מסמנים מה כבר קיים אצלכם, והסולם מראה את הצעד הבא. זו מסגרת חשיבה כללית, לא ייעוץ אישי: אצל כל אחד הסדר יכול להשתנות.</p>
    <section class="card" aria-live="polite"><div class="progress" role="progressbar" aria-label="התקדמות בסולם"><div id="ldBar"></div></div><p id="ldSum" class="mt"></p></section>
    <ol class="ladder mt">${LADDER.map((r, i) => `
      <li class="rung card"><div class="rung-h"><span class="rung-s" aria-hidden="true">⬜</span><b>${i + 1}. ${esc(r.t)}</b></div>
        <label class="choice"><input type="checkbox" data-i="${i}" ${st[i] ? "checked" : ""}><span>${esc(r.q)}</span></label>
        <p class="small muted">${esc(r.why)}</p><a class="small" href="${r.link[0]}">${esc(r.link[1])} ←</a></li>`).join("")}</ol>
    <p class="small muted mt">הכלי לימודי בלבד ואינו ייעוץ פיננסי. ההתקדמות נשמרת בדפדפן שלכם בלבד.</p>`;
  document.querySelectorAll(".rung input").forEach(c => c.onchange = () => {
    const was = LADDER.every((_, i) => st[i]);
    st[c.dataset.i] = c.checked ? 1 : 0; if (!c.checked) delete st[c.dataset.i];
    if (!was && LADDER.every((_, i) => st[i]) && window.confetti) confetti();
    try { localStorage.setItem("ia-ladder", JSON.stringify(st)); } catch (e) { /* ignore */ }
    draw();
  });
  draw();
};
