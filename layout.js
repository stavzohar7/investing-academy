// ===================================================================
//  דף הבית, מסלול הלימוד ומפת האתר — מסודרים לפי חלקי הקורס
//  (נטען אחרון, אחרי כל שאר הקבצים)
// ===================================================================
TITLES.sitemap = "מפת האתר";

function firstOpenLesson(levelIds) {
  const ls = levelIds.flatMap(id => (window.CURRICULUM.find(l => l.id === id) || { lessons: [] }).lessons);
  return ls.find(x => !(x.id in State.data.done)) || ls[0];
}

function partCard(p) {
  const pr = partProgress(p), next = firstOpenLesson(p.levels);
  const state = pr.done === pr.total ? "✅ הושלם" : pr.done ? `${pr.done}/${pr.total} שיעורים` : `${pr.total} שיעורים`;
  return `<a class="card part-card kind-${p.kind}" href="#lesson/${next.id}" aria-label="${esc(p.title)} — ${state}">
    <div class="row"><span class="part-ic" aria-hidden="true">${p.icon}</span><b>${esc(p.title)}</b></div>
    <p class="small muted">${esc(p.desc)}</p>
    <div class="progress" aria-hidden="true"><div style="width:${pr.pct * 100}%"></div></div>
    <div class="small muted mt">${state} · ${p.levels.length} ${p.levels.length === 1 ? "שלב" : "שלבים"}</div>
  </a>`;
}

function termCard() {
  let G = window.GLOSSARY;
  if (State.data.track === "young") {
    const adv = /אופצי|Theta|Delta|Gamma|Vega|שורט|Short|נר |נרות|RSI|MACD|ATR|ממוצע נע|Moving Average|תמיכה|התנגדות|Fibonacci|פיבונאצ|Stop|סטופ|Trailing|Bollinger|Breakout|פריצה|VCP|Setup|Candle|Gap|גאפ|VWAP|OBV|Piotroski|Altman|Beneish|EV\/EBITDA|WACC|DCF|Beta|בטא|Alpha|אלפא|Sharpe|שארפ/i;
    const easy = G.filter(x => !adv.test(x[0] + " " + x[1]));
    if (easy.length > 10) G = easy;
  }
  const g = G[Math.floor(Date.now() / 86400000) % G.length];
  return `<section class="card" aria-labelledby="dTerm"><div class="small muted">📖 מושג היום</div>
    <h2 id="dTerm" style="font-size:1.15rem;margin:6px 0 2px;color:var(--gold)">${esc(g[0])} <span class="small muted" lang="en" dir="ltr">${esc(g[1])}</span></h2>
    <p class="small">${esc(g[2])}</p><a class="small" href="#glossary/cards">חזרה בכרטיסיות ←</a></section>`;
}

Routes.home = function () {
  const lessons = ALL_LESSONS();
  const doneN = Object.keys(State.data.done).length;
  const next = nextLesson();
  const q = QUOTES[new Date().getDate() % QUOTES.length];
  const r = currentRank(), st = streak();
  const due = window.dueCount ? dueCount() : 0;

  app().innerHTML = `
  <a class="card health-banner" href="#health"><span aria-hidden="true" style="font-size:1.8rem">🩺</span><span><b>בדיקת בריאות פיננסית: 3 דקות, ציון ושלושה צעדים להתחלה</b><br><span class="small muted">10 שאלות על כרית ביטחון, חובות, תקציב, פנסיה ותכנון. נשמר בדפדפן שלכם בלבד.</span></span><span class="btn small">לבדיקה ←</span></a>

  <section class="card hero" aria-labelledby="heroTitle">
    <div>
      <h1 id="heroTitle">לנהל כסף נכון ולהתחיל <span>להשקיע, צעד אחר צעד</span></h1>
      <p class="muted">קורס חינמי בעברית, מאפס, במיוחד לצעירים ולרווקים: קודם <b>יסודות הכסף</b> (תקציב, כרית ביטחון, חובות), ואז <b>השקעה לטווח ארוך</b> — עם תרגול, כלים ובדיקת בריאות פיננסית.</p>
      <div class="row mt">
        <a class="btn" href="#lesson/${next.id}">${doneN ? "המשך ללמוד ←" : "התחל מאפס ←"}</a>
        ${State.data.profile ? `<a class="btn ghost" href="#path">למסלול המלא</a>` : `<a class="btn ghost" href="#start">🚀 תוכנית אישית</a>`}
      </div>
      <p class="small muted mt">השיעור הבא: <b>${next.levelIcon} ${esc(next.title)}</b></p>
    </div>
    <blockquote class="quote">"${q[0]}"<span class="who">— ${q[1]}</span></blockquote>
  </section>

  <div class="stats-strip" role="group" aria-label="ההתקדמות שלי">
    <a href="#progress"><b>${doneN}/${lessons.length}</b><span>שיעורים</span></a>
    <a href="#progress"><b>${r.icon} ${r.name}</b><span>${State.data.xp} XP</span></a>
    <a href="#progress"><b>${st} 🔥</b><span>ימי רצף</span></a>
  </div>

  <div id="finReminder" class="mb"></div>
  <h2>היום</h2>
  <div class="today-row mb">
    <a class="card today-card" href="#practice"><div class="small muted">🧠 אימון יומי</div><h2 style="font-size:1.15rem;margin:6px 0">${due ? `${due} שאלות מחכות` : "חזרה מרווחת"}</h2><p class="small muted">5 דקות ביום ששומרות על מה שלמדת.</p><span class="btn small">לאימון ←</span></a>
    ${termCard()}
  </div>

  <h2>🧰 כלים להתחלה</h2>
  <h3 class="tile-h">לסדר את הכסף</h3>
  <div class="tile-grid"><a class="tile" href="#health"><span class="tile-ic" aria-hidden="true">🩺</span><b>בדיקת בריאות</b><span class="small muted">ציון ושלושה צעדים להתחלה</span></a><a class="tile" href="#ladder"><span class="tile-ic" aria-hidden="true">🪜</span><b>סולם הכסף</b><span class="small muted">באיזה שלב אני?</span></a><a class="tile" href="#challenge"><span class="tile-ic" aria-hidden="true">🏁</span><b>אתגר 30 יום</b><span class="small muted">משימה קטנה ביום</span></a><a class="tile" href="#finance"><span class="tile-ic" aria-hidden="true">💸</span><b>התנהלות כספית</b><span class="small muted">תמונת מצב ותוכנית</span></a><a class="tile" href="#money"><span class="tile-ic" aria-hidden="true">💰</span><b>תקציב וחובות</b><span class="small muted">לאן הכסף הולך</span></a><a class="tile" href="#money/delay"><span class="tile-ic" aria-hidden="true">⏳</span><b>עלות ההמתנה</b><span class="small muted">כמה עולה לדחות חיסכון</span></a><a class="tile" href="#money/hours"><span class="tile-ic" aria-hidden="true">⏱️</span><b>מחיר בשעות</b><span class="small muted">כמה שעות עבודה עולה קנייה</span></a><a class="tile" href="#youth"><span class="tile-ic" aria-hidden="true">🎓</span><b>מסלול 12 חודשים</b><span class="small muted">צעד אחר צעד לצעירים</span></a></div>
  <h3 class="tile-h">להתחיל להשקיע</h3>
  <div class="tile-grid"><a class="tile" href="#charter"><span class="tile-ic" aria-hidden="true">📜</span><b>החוקה שלי</b><span class="small muted">כללי השקעה מראש</span></a><a class="tile" href="#risk"><span class="tile-ic" aria-hidden="true">🧪</span><b>סבלנות לסיכון</b><span class="small muted">יכולת מול נכונות</span></a><a class="tile" href="#assets"><span class="tile-ic" aria-hidden="true">🧱</span><b>בניית תיק</b><span class="small muted">במה להתמקד</span></a><a class="tile" href="#compare"><span class="tile-ic" aria-hidden="true">⚖️</span><b>השוואת עלויות</b><span class="small muted">קרנות וברוקרים</span></a><a class="tile" href="#tools"><span class="tile-ic" aria-hidden="true">🧮</span><b>מחשבוני השקעה</b><span class="small muted">ריבית דריבית ועוד</span></a><a class="tile" href="#timemachine"><span class="tile-ic" aria-hidden="true">🕰️</span><b>מכונת הזמן</b><span class="small muted">האם הייתם שורדים משבר?</span></a><a class="tile" href="#lifegame"><span class="tile-ic" aria-hidden="true">🎲</span><b>תרחישי חיים</b><span class="small muted">מה הייתם עושים?</span></a><a class="tile tile-more" href="#sitemap"><span class="tile-ic" aria-hidden="true">🧭</span><b>כל האתר</b><span class="small muted">מפת האתר המלאה</span></a></div>

  <h2>🗺️ הדרך שלך — ${PARTS.length} חלקים</h2>
  <p class="small muted">מהיסודות והתקציב, דרך השקעה לטווח ארוך, ועד הערכת עסקים. לחץ על חלק כדי להמשיך מהשיעור הבא בו.</p>
  <div class="parts-grid">${PARTS.map(partCard).join("")}</div>

  <h2 class="mt">📡 מהשוק</h2>
  <p class="small muted">חומר להעשרה אחרי שהיסודות במקום: ניתוח שבועי וחדשות. אינו המלצה לקנות או למכור.</p>
  <div class="today-row mb"><div id="weeklyTeaser"></div><div id="newsTeaser"></div></div>

  <details class="card mt">
    <summary>⚙️ התאמת מסלול הלימוד${State.data.track !== "all" ? ` · נבחר: ${TRACKS[State.data.track].name}` : ""}</summary>
    <p class="small muted mt">המסלול קובע אילו שלבים מסומנים כ"שלך" ומה "השיעור הבא". תמיד אפשר ללמוד הכול.</p>
    <div class="track-grid" role="group" aria-label="בחירת מסלול לימוד">
      ${Object.entries(TRACKS).map(([k, t]) => `<button type="button" class="track" data-track="${k}" aria-pressed="${State.data.track === k}">
        <span aria-hidden="true" style="font-size:1.5rem">${t.icon}</span><b>${t.name}</b><span class="small muted">${t.desc}</span></button>`).join("")}
    </div>
  </details>`;

  if (window.weeklyTeaser) weeklyTeaser($("#weeklyTeaser"));
  if (window.newsTeaser) newsTeaser($("#newsTeaser"));
  if (window.financeReminder) financeReminder($("#finReminder"));
  if (window.healthReminder) healthReminder($("#finReminder"));
  if (window.quarterReminder) quarterReminder($("#finReminder"));
  $$(".track").forEach(b => b.onclick = () => {
    State.data.track = b.dataset.track; State.save();
    toast(`נבחר: ${TRACKS[b.dataset.track].name}`);
    Routes.home();
  });
};

// ===================== מסלול הלימוד =====================
Routes.path = function () {
  const track = TRACKS[State.data.track];
  app().innerHTML = `
    <h1>🗺️ מסלול הלימוד</h1>
    <p class="muted">${PARTS.length} חלקים · ${window.CURRICULUM.length} שלבים · ${ALL_LESSONS().length} שיעורים. שיעור נחשב שהושלם כשעוברים את הבוחן ב-70% ומעלה. מסלול נוכחי: <b>${track.icon} ${track.name}</b> (<a href="#home">שינוי</a>)</p>
    <div class="row mb">
      <div class="field" style="flex:1;min-width:240px">
        <label for="pathSearch">חיפוש בכל השיעורים</label>
        <input id="pathSearch" type="search" placeholder="למשל: ROIC, סטופ, דיבידנד, בועה..." autocomplete="off" />
      </div>
      <label class="row small" style="margin-top:22px;cursor:pointer"><input type="checkbox" id="onlyOpen" /> רק שיעורים שלא הושלמו</label>
    </div>
    <div class="row small mb"><button type="button" class="btn ghost small" id="openAll">פתח את כל השלבים</button><button type="button" class="btn ghost small" id="closeAll">סגור הכול</button>
      <a class="btn ghost small" href="#capstone">🎓 פרויקט גמר ותעודה</a><a class="btn ghost small" href="#sitemap">🧭 מפת האתר</a></div>
    <div id="searchOut" aria-live="polite"></div>
    <div id="levelsOut"></div>
    <div class="row mt"><span class="spacer"></span><button class="btn ghost small" type="button" onclick="resetProgress()">איפוס התקדמות</button></div>`;

  // השלב שבו ממשיכים (הראשון שיש בו שיעור שלא הושלם, במסלול הנוכחי)
  const current = window.CURRICULUM.find(lv => inTrack(lv.id) && !lvLessonsDone(lv)) || window.CURRICULUM[0];

  const drawLevels = (forceOpen) => {
    const only = $("#onlyOpen").checked;
    const html = PARTS.map(p => {
      const pr = partProgress(p);
      const levels = p.levels.map(id => window.CURRICULUM.find(l => l.id === id)).map(lv => {
        const i = window.CURRICULUM.indexOf(lv);
        const d = lv.lessons.filter(x => x.id in State.data.done).length;
        const items = lv.lessons.filter(ls => !only || !(ls.id in State.data.done));
        if (!items.length) return "";
        const ex = lvExamScore(lv.id);
        const open = forceOpen === true || (forceOpen !== false && (only || lv.id === current.id));
        return `<details class="level ${inTrack(lv.id) ? "" : "dim"}" ${open ? "open" : ""}>
          <summary><span class="level-num" aria-hidden="true">${lv.icon}</span>
            <span class="lv-title"><b>שלב ${i + 1}: ${esc(lv.title)}</b><span class="small muted">${esc(lv.subtitle)}${inTrack(lv.id) ? "" : " · לא במסלול שבחרת"}</span></span>
            <span class="lv-prog">${d}/${lv.lessons.length}</span></summary>
          <div class="level-body">
            <div class="row small level-links"><a href="#level/${lv.id}">📘 פתיחת השלב ומשימה</a><a href="#level/${lv.id}/exam">📝 מבחן שלב${ex != null ? ` (${ex}%)` : ""}</a><a href="#summary/${lv.id}">📋 סיכום</a>
              ${ex >= 80 && d === lv.lessons.length ? `<a href="#certificate/${lv.id}">🎓 תעודה</a>` : ""}</div>
            <ul class="lessons">${items.map(ls => {
              const done = ls.id in State.data.done, no = lv.lessons.indexOf(ls) + 1;
              return `<li><a class="lesson-tile ${done ? "done" : ""}" href="#lesson/${ls.id}">
                <span class="check" aria-hidden="true">${done ? "✅" : "○"}</span>
                <div class="t">${i + 1}.${no} ${esc(ls.title)}</div>
                <div class="m">⏱ ${ls.minutes} דק' · ${ls.quiz.length} שאלות${done ? ` · <span class="good">הושלם (${State.data.done[ls.id]}%)</span>` : ""}</div></a></li>`;
            }).join("")}</ul>
          </div></details>`;
      }).join("");
      if (!levels.trim()) return "";
      return `<section class="part-sec kind-${p.kind}" aria-labelledby="ph-${p.id}">
        <header class="part-head"><span class="part-ic" aria-hidden="true">${p.icon}</span>
          <div><h2 id="ph-${p.id}">${esc(p.title)}</h2><p class="small muted">${esc(p.desc)}</p></div>
          <div class="part-prog"><b>${pr.done}/${pr.total}</b><div class="progress" aria-hidden="true"><div style="width:${pr.pct * 100}%"></div></div></div></header>
        ${levels}</section>`;
    }).join("") || `<p class="muted">כל הכבוד — השלמת את כל השיעורים! 🎉</p>`;
    $("#levelsOut").innerHTML = html;
  };

  const index = ALL_LESSONS().map(l => ({ l, text: stripHtml(l.body + " " + l.takeaways.join(" ")) }));
  const search = q => {
    q = q.trim();
    if (q.length < 2) { $("#searchOut").innerHTML = ""; return; }
    const ql = q.toLowerCase();
    const hits = index.filter(x => x.l.title.toLowerCase().includes(ql) || x.text.toLowerCase().includes(ql)).slice(0, 12);
    const mark = s => esc(s).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), m => `<mark>${m}</mark>`);
    $("#searchOut").innerHTML = `<h2 class="small muted">${hits.length ? `נמצאו ${hits.length} שיעורים` : "לא נמצאו תוצאות"}</h2>
      <ul class="search-results">${hits.map(({ l, text }) => {
        const p = text.toLowerCase().indexOf(ql);
        const snip = p >= 0 ? (p > 60 ? "…" : "") + text.slice(Math.max(0, p - 60), p + 100) + "…" : "";
        return `<li><a href="#lesson/${l.id}"><b>${l.levelIcon} ${mark(l.title)}</b><div class="small muted">${mark(snip)}</div></a></li>`;
      }).join("")}</ul>`;
  };
  $("#pathSearch").addEventListener("input", e => search(e.target.value));
  $("#onlyOpen").addEventListener("change", () => drawLevels());
  $("#openAll").onclick = () => drawLevels(true);
  $("#closeAll").onclick = () => drawLevels(false);
  drawLevels();
};

// ===================== מפת האתר =====================
const SITEMAP = [
  ["📚 ללמוד", [["🩺", "בדיקת בריאות פיננסית — ציון ושלושה צעדים", "health", "10 שאלות ואיפה כדאי להתחיל"], ["🪜", "סולם הכסף — באיזה שלב אני?", "ladder", "שבעה שלבים והצעד הבא"], ["🗓️", "בדיקת רבעון", "quarter", "טקס כספי של 20 דקות אחת לשלושה חודשים"], ["🏁", "אתגר 30 יום לסדר כלכלי", "challenge", "משימה קטנה ביום: תקציב, מנויים, חובות, כרית ומטרה"], ["📜", "החוקה האישית שלי", "charter", "כללי השקעה כתובים מראש, לפני שהשוק מלחיץ"], ["🎲", "תרחישי חיים", "lifegame", "החלטות כסף אמיתיות של צעירים, עם משוב"], ["🚀", "התחל כאן — תוכנית אישית", "start", "ארבע שאלות ותוכנית לימוד"], ["🗺️", "מסלול הלימוד", "path", "כל השלבים והשיעורים, לפי חלקים"], ["🎓", "פרויקט הגמר ותעודות", "capstone", "ניתוח מלא של חברה, ותעודות סיום"], ["📋", "סיכומי שלבים", "path", "נקודות המפתח של כל שלב, בעמוד אחד"]]],
  ["🏢📉 ניתוח שבועי", [["🏠", "סקירת השבוע", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/overview", "מצב השוק ועשר המניות במבט אחד"], ["🏢", "ניתוח פונדמנטלי", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/fundamental", "שווי, חפיר ומחיר"], ["📉", "ניתוח טכני", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/technical", "מגמה, ממוצעים וסיכון"], ["🧩", "משולב", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/combined", "מתי העדשות מסכימות"], ["🔮", "תחזית ומחיר", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/outlook", "תרחישים ואזורי מרווח ביטחון"], ["📈", "כרטיס ביצועים ומכתבים", "weekly/scorecard", "כך נמדדים הניתוחים מול המדד"]]],
  ["🎬 קורס מוקרן", [["🎬", "כל השיעורים כמצגת מוקרנת", "watch", "קריינות קולית וכתוביות — ללמוד בלי לקרוא"]]],
  ["🗞️ חדשות", [["🗞️", "מהדורה יומית — חדשות ומניות", "news", "מה הזיז את וול סטריט, עם מקורות וסימון למה שלא אומת"]]],
  ["🧠 לתרגל", [["🧠", "אימון יומי", "practice", "חזרה מרווחת"], ["🧬", "איזה סגנון משקיע אתה?", "style", "שאלון קצר להיכרות עם עצמך"], ["🧪", "מעבדת תרגול", "lab", "חישובים על דוחות"], ["🕰️", "מכונת הזמן", "timemachine", "האם היית שורד משבר?"], ["🃏", "כרטיסיות מונחים", "glossary/cards", "משחק זיכרון"]]],
  ["🧰 כלים", [["🧮", "מחשבונים", "tools", "DCF, פוזיציה, יחסים, ריבית דריבית, עצמאות כלכלית"], ["👁️", "רשימת מעקב ותזות", "watchlist", "כתוב תזה לפני הקנייה"], ["✅", "צ'קליסט באפט", "checklist", "ניתוח חברה צעד אחר צעד"], ["📓", "יומן מסחר", "journal", "תיעוד ותוחלת"]]],
  ["📖 ידע", [["📚", "ספריית המשקיע", "library", "15 ספרים"], ["📜", "ציר הזמן של השווקים", "timeline", "400 שנה של בועות וקריסות"], ["📐", "דף נוסחאות", "formulas", "כל הנוסחאות במקום אחד"], ["📖", "מילון מונחים", "glossary", "חיפוש מונחים"], ["❓", "שאלות נפוצות", "faq", "תשובות למתחילים"]]],
  ["👤 אישי", [["📊", "ההתקדמות שלי", "progress", "ציונים, גיבוי ושחזור"], ["🛡️", "אמינות ותיקונים", "about", "איך נבדק התוכן ויומן תיקונים"], ["♿", "הצהרת נגישות", "accessibility", "מה נעשה ומה המגבלות"]]]
];

Routes.sitemap = function () {
  app().innerHTML = `
    <h1>🧭 מפת האתר</h1>
    <p class="muted">כל מה שיש באתר במקום אחד. אפשר גם לחפש בכל האתר עם <kbd>Ctrl</kbd>+<kbd>K</kbd> או הקשה על <kbd>/</kbd>.</p>
    <div class="grid grid-2">${SITEMAP.map(([title, items]) => `
      <section class="card" aria-labelledby="sm-${esc(title)}"><h2 id="sm-${esc(title)}" style="font-size:1.15rem">${title}</h2>
        <ul class="sitemap-list">${items.map(i => `<li><a href="#${i[2]}"><span aria-hidden="true">${i[0]}</span> <b>${i[1]}</b></a><span class="small muted">${i[3]}</span></li>`).join("")}</ul></section>`).join("")}
    </div>
    <section class="card mt"><h2 style="font-size:1.15rem">🗺️ חלקי הקורס</h2>
      <ol class="sitemap-list">${PARTS.map(p => `<li><a href="#path"><span aria-hidden="true">${p.icon}</span> <b>${esc(p.title)}</b></a><span class="small muted">${esc(p.desc)}</span></li>`).join("")}</ol></section>`;
};

// ===================== ניווט תחתון בטלפון =====================
window.addEventListener("load", () => {
  const more = $("#bnMore");
  if (more) more.onclick = () => { $("#menuBtn").click(); window.scrollTo({ top: 0, behavior: "smooth" }); };
});
