// ===================================================================
//  שני עולמות נפרדים באתר: 💰 ניהול כסף (הבסיס) ו-📈 השקעות ומניות (ההשקעה עצמה).
//  כאן דפי הכניסה של כל עולם. תוכן לימודי בלבד, אינו ייעוץ פיננסי.
// ===================================================================
TITLES.moneyhub = "ניהול כסף";
TITLES.investhub = "השקעות ומניות";

const MONEY_TILES = [
  ["🩺", "בדיקת בריאות", "health", "ציון ושלושה צעדים להתחלה"], ["🪜", "סולם הכסף", "ladder", "באיזה שלב אני?"],
  ["🏁", "אתגר 30 יום", "challenge", "משימה קטנה ביום"], ["🗓️", "בדיקת רבעון", "quarter", "20 דקות כל שלושה חודשים"],
  ["💸", "התנהלות כספית", "finance", "תמונת מצב ותוכנית"], ["💰", "תקציב וחובות", "money", "לאן הכסף הולך"],
  ["💪", "כמה לחסוך", "money/capacity", "ארבעה תרחישים"], ["⏱️", "מחיר בשעות", "money/hours", "כמה שעות עולה קנייה"],
  ["⏳", "עלות ההמתנה", "money/delay", "כמה עולה לדחות חיסכון"], ["💳", "עלות אשראי", "money/credit", "ריבית אמיתית של תשלומים"],
  ["🎓", "מסלול 12 חודשים", "youth", "צעד אחר צעד לצעירים"], ["🎲", "תרחישי חיים", "lifegame", "מה הייתם עושים?"]
];
const INVEST_TILES = [
  ["📜", "החוקה שלי", "charter", "כללי השקעה מראש"], ["🧪", "סבלנות לסיכון", "risk", "יכולת מול נכונות"],
  ["🧱", "בניית תיק", "assets", "במה להתמקד"], ["⚖️", "השוואת עלויות", "compare", "קרנות וברוקרים"],
  ["💼", "מבחן קיצון", "portfolio", "תרחיש ירידה לתיק"], ["🧮", "מחשבוני השקעה", "tools", "ריבית דריבית ועוד"],
  ["🕰️", "מכונת הזמן", "timemachine", "האם הייתם שורדים משבר?"], ["🧠", "אימון יומי", "practice", "חזרה מרווחת"],
  ["📚", "ספריית המשקיע", "library", "ספרים קלאסיים"], ["📖", "מילון מונחים", "glossary", "חיפוש מונחים"],
  ["📐", "דף נוסחאות", "formulas", "כל הנוסחאות"], ["🧭", "איזה סגנון אתה?", "style", "שאלון קצר"]
];
const tileHtml = t => `<a class="tile" href="#${t[2]}"><span class="tile-ic" aria-hidden="true">${t[0]}</span><b>${t[1]}</b><span class="small muted">${t[3]}</span></a>`;

function sectionLessons(section) { return ALL_LESSONS().filter(l => sectionOfLevel(l.levelId) === section); }
function sectionProgress(section) {
  const ls = sectionLessons(section), done = ls.filter(l => l.id in State.data.done).length;
  return { done, total: ls.length, pct: ls.length ? done / ls.length : 0 };
}
function sectionNext(section) {
  const ls = sectionLessons(section).filter(l => inTrack(l.levelId));
  const pool = ls.length ? ls : sectionLessons(section);
  return pool.find(l => !(l.id in State.data.done)) || pool[pool.length - 1];
}
function sectionChips(cur) {
  return `<nav class="section-chips" aria-label="בחירת עולם">${["money", "invest"].map(k => `<a class="section-chip sc-${k}" href="${SECTIONS[k].hub}" ${k === cur ? 'aria-current="page"' : ""}><span aria-hidden="true">${SECTIONS[k].icon}</span> ${SECTIONS[k].name}</a>`).join("")}</nav>`;
}
function sectionCourseCard(section, label) {
  const pr = sectionProgress(section), nx = sectionNext(section), SEC = SECTIONS[section];
  return `<section class="card" aria-labelledby="cc-${section}"><h2 id="cc-${section}">${label}</h2>
    <div class="progress" role="progressbar" aria-label="התקדמות" aria-valuenow="${Math.round(pr.pct * 100)}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pr.pct * 100}%"></div></div>
    <p class="small muted mt">${pr.done} מתוך ${pr.total} שיעורים הושלמו</p>
    ${nx ? `<p>השיעור הבא: <a href="#lesson/${nx.id}"><b>${nx.levelIcon} ${esc(nx.title)}</b></a></p>` : ""}
    <div class="row mt">${nx ? `<a class="btn" href="#lesson/${nx.id}">${pr.done ? "המשך ללמוד ←" : "התחל ללמוד ←"}</a>` : ""}<a class="btn ghost" href="${SEC.path}">כל השיעורים</a></div></section>`;
}

Routes.moneyhub = function () {
  app().innerHTML = `
    <header class="hub-head hh-money"><span class="hh-ic" aria-hidden="true">💰</span><div><h1>ניהול כסף</h1>
    <p>הבסיס: לדעת לאן הכסף הולך, לסגור חובות יקרים, לבנות כרית ביטחון ולתכנן קדימה. זה עולם נפרד מ<a href="#investhub">מניות והשקעות</a>, והוא בא לפניו.</p></div></header>
    ${sectionChips("money")}
    <a class="card health-banner" href="#health"><span aria-hidden="true" style="font-size:1.8rem">🩺</span><span><b>בדיקת בריאות פיננסית: 3 דקות, ציון ושלושה צעדים</b><br><span class="small muted">מתחילים מכאן כדי לדעת איפה אתם עומדים.</span></span><span class="btn small">לבדיקה ←</span></a>
    <div id="mhRem" class="mb"></div>
    ${sectionCourseCard("money", "📘 הקורס בניהול כסף")}
    <h2 class="mt">🧰 הכלים</h2>
    <div class="tile-grid tg-money">${MONEY_TILES.map(tileHtml).join("")}</div>
    <div class="box mt">מוכנים להשקיע? קודם בדקו ב<a href="#ladder">סולם הכסף</a> שיש כרית ביטחון ושאין חוב יקר, ואז עברו ל<a href="#investhub">📈 השקעות ומניות</a>.</div>
    <p class="small muted mt">התוכן לימודי בלבד ואינו ייעוץ פיננסי, פנסיוני או מס.</p>`;
  const rem = document.getElementById("mhRem");
  if (window.financeReminder) financeReminder(rem);
  if (window.healthReminder) healthReminder(rem);
  if (window.quarterReminder) quarterReminder(rem);
};

Routes.investhub = function () {
  app().innerHTML = `
    <header class="hub-head hh-invest"><span class="hh-ic" aria-hidden="true">📈</span><div><h1>השקעות ומניות</h1>
    <p>ללמוד להשקיע: מניות, קרנות מדד, הערכת עסקים, סיכון ובניית תיק. זה עולם נפרד מ<a href="#moneyhub">ניהול הכסף האישי</a>, ומומלץ להגיע אליו אחרי שהבסיס מסודר.</p></div></header>
    ${sectionChips("invest")}
    <div class="box">⚠️ לפני שמשקיעים: כרית ביטחון, בלי חוב יקר, ופנסיה בבדיקה. אפשר לבדוק את זה ב<a href="#ladder">סולם הכסף</a> (בעולם ניהול הכסף).</div>
    <div class="mt">${sectionCourseCard("invest", "📘 הקורס בהשקעות")}</div>
    <h2 class="mt">🗺️ חלקי הקורס</h2>
    <div class="parts-grid">${PARTS.filter(p => p.section === "invest").map(partCard).join("")}</div>
    <h2 class="mt">🧰 הכלים והלמידה</h2>
    <div class="tile-grid tg-invest">${INVEST_TILES.map(tileHtml).join("")}</div>
    <h2 class="mt">📡 מהשוק</h2>
    <p class="small muted">חומר להעשרה: ניתוח שבועי וחדשות. אינו המלצה לקנות או למכור.</p>
    <div class="today-row mb"><div id="weeklyTeaser"></div><div id="newsTeaser"></div></div>
    <p class="small muted mt">התוכן לימודי בלבד ואינו ייעוץ השקעות, פנסיה או מס.</p>`;
  if (window.weeklyTeaser) weeklyTeaser(document.getElementById("weeklyTeaser"));
  if (window.newsTeaser) newsTeaser(document.getElementById("newsTeaser"));
};
