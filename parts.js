// ===================================================================
//  חלקי הקורס — קבוצות של שלבים. הניתוח הפונדמנטלי והניתוח הטכני מופרדים בבירור.
//  (השלבים עצמם מוגדרים בקבצי content*.js; כאן רק מקבצים אותם)
// ===================================================================
// שני עולמות נפרדים: ניהול כסף אישי (הבסיס) והשקעות ומניות (ההשקעה עצמה)
const MONEY_LEVELS = ["lf", "ly"];
const sectionOfLevel = id => MONEY_LEVELS.includes(id) ? "money" : "invest";
const SECTIONS = {
  money: { icon: "💰", name: "ניהול כסף", hub: "#moneyhub", path: "#path/money", pathName: "מסלול ניהול כסף" },
  invest: { icon: "📈", name: "השקעות ומניות", hub: "#investhub", path: "#path", pathName: "מסלול השקעות" }
};
const sectionLevels = id => window.CURRICULUM.filter(l => sectionOfLevel(l.id) === sectionOfLevel(id));
const lvNo = id => sectionLevels(id).findIndex(l => l.id === id) + 1;
const lvCount = id => sectionLevels(id).length;
const PARTS = [
  { id: "pm", section: "money", kind: "base", icon: "💰", title: "ניהול כסף אישי", short: "ניהול כסף",
    desc: "תקציב, כרית ביטחון, חובות, פנסיה, מטרות והחלטות יומיומיות. הבסיס שלפני כל השקעה, ונפרד ממנה.", levels: ["lf", "ly"] },
  { id: "p1", section: "invest", kind: "base", icon: "🌱", title: "חלק א׳ — יסודות ההשקעה", short: "יסודות",
    desc: "מה זו מניה, ריבית דריבית, הבורסה, קרנות מדד, ומה מסדרים לפני שמשקיעים.", levels: ["l1"] },
  { id: "p2", section: "invest", kind: "fund", icon: "🏢", title: "חלק ב׳ — ניתוח פונדמנטלי", short: "פונדמנטלי",
    desc: "להבין מה עסק שווה: דוחות כספיים, חפיר והנהלה והערכת שווי. עונה על השאלה \"מה העסק שווה, והאם המחיר סביר\".", levels: ["l2", "l3"] },
  { id: "p4", section: "invest", kind: "risk", icon: "🛡️", title: "חלק ג׳ — סיכון ובניית תיק", short: "סיכון ותיק",
    desc: "ניהול סיכונים, פיזור, תוכנית השקעה כתובה, אג\"ח, אופציות ועצמאות כלכלית.", levels: ["l5", "lp"] },
  { id: "p5", section: "invest", kind: "mind", icon: "🧠", title: "חלק ד׳ — פסיכולוגיה, מאקרו והיסטוריה", short: "פסיכולוגיה והיסטוריה",
    desc: "ההטיות שהורסות משקיעים, ריבית ומחזורים, ובועות וקריסות לאורך ההיסטוריה.", levels: ["l6", "lm"] },
  { id: "p6", section: "invest", kind: "master", icon: "👑", title: "חלק ה׳ — רמת מאסטר", short: "מאסטר",
    desc: "מחברים הכול: תהליך ניתוח מלא, בניית תיק, מבחן גמר ופרויקט גמר.", levels: ["l7"] }
];

function partOfLevel(levelId) { return PARTS.find(p => p.levels.includes(levelId)); }
function partProgress(p) {
  const lessons = p.levels.flatMap(id => (window.CURRICULUM.find(l => l.id === id) || { lessons: [] }).lessons);
  const done = lessons.filter(x => x.id in State.data.done).length;
  return { done, total: lessons.length, pct: lessons.length ? done / lessons.length : 0 };
}
