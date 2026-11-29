// ===================================================================
//  חלקי הקורס — קבוצות של שלבים. הניתוח הפונדמנטלי והניתוח הטכני מופרדים בבירור.
//  (השלבים עצמם מוגדרים בקבצי content*.js; כאן רק מקבצים אותם)
// ===================================================================
const PARTS = [
  { id: "p1", kind: "base", icon: "🌱", title: "חלק א׳ — יסודות", short: "יסודות",
    desc: "מה זו מניה, ריבית דריבית, הבורסה, וניהול כסף אישי: תקציב, כרית ביטחון, חובות ומטרות — הבסיס שלפני כל השקעה.", levels: ["l1", "lf", "ly"] },
  { id: "p2", kind: "fund", icon: "🏢", title: "חלק ב׳ — ניתוח פונדמנטלי", short: "פונדמנטלי",
    desc: "להבין מה עסק שווה: דוחות כספיים, חפיר והנהלה, והערכת שווי. עונה על השאלה \"מה העסק שווה, והאם המחיר סביר\".", levels: ["l2", "l3"] },
  { id: "p4", kind: "risk", icon: "🛡️", title: "חלק ג׳ — סיכון ובניית תיק", short: "סיכון ותיק",
    desc: "ניהול סיכונים, פיזור, תוכנית השקעה כתובה, אג\"ח, אופציות ועצמאות כלכלית.", levels: ["l5", "lp"] },
  { id: "p5", kind: "mind", icon: "🧠", title: "חלק ד׳ — פסיכולוגיה, מאקרו והיסטוריה", short: "פסיכולוגיה והיסטוריה",
    desc: "ההטיות שהורסות משקיעים, ריבית ומחזורים, ולקחים מהמשקיעים הגדולים ומסיפורי הצלחה וכישלון אמיתיים.", levels: ["l6", "lm", "lg", "lc"] },
  { id: "p6", kind: "master", icon: "👑", title: "חלק ה׳ — רמת מאסטר", short: "מאסטר",
    desc: "מחברים הכול: תהליך ניתוח מלא, שילוב פונדמנטלי וטכני, בניית תיק, מבחן גמר ופרויקט גמר.", levels: ["l7"] }
];

function partOfLevel(levelId) { return PARTS.find(p => p.levels.includes(levelId)); }
function partProgress(p) {
  const lessons = p.levels.flatMap(id => (window.CURRICULUM.find(l => l.id === id) || { lessons: [] }).lessons);
  const done = lessons.filter(x => x.id in State.data.done).length;
  return { done, total: lessons.length, pct: lessons.length ? done / lessons.length : 0 };
}
