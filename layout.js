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
  const q = QUOTES[new Date().getDate() % QUOTES.length];
  const r = currentRank(), st = streak();
  const due = window.dueCount ? dueCount() : 0;
  const world = k => {
    const pr = sectionProgress(k), nx = sectionNext(k), SEC = SECTIONS[k];
    const txt = k === "money"
      ? "תקציב, כרית ביטחון, חובות, פנסיה ותכנון קדימה. הבסיס שלפני כל השקעה."
      : "מניות, קרנות מדד, הערכת עסקים, סיכון ובניית תיק. אחרי שהבסיס מסודר.";
    return `<section class="card world world-${k}" aria-labelledby="w-${k}">
      <div class="world-top"><div class="world-ic" aria-hidden="true">${SEC.icon}</div>${window.ringHtml ? ringHtml(pr.pct) : ""}</div>
      <h2 id="w-${k}">${SEC.name}</h2>
      <p class="muted">${txt}</p>
      <p class="small muted">${pr.done} מתוך ${pr.total} שיעורים${nx ? ` · הבא: ${esc(nx.title)}` : ""}</p>
      <div class="row"><a class="btn" href="${SEC.hub}">${k === "money" ? "לניהול כסף ←" : "להשקעות ←"}</a></div></section>`;
  };

  // כרטיס "המשך מאיפה שעצרת": העולם שבו יש יותר התקדמות (או כסף, למשתמש חדש)
  const pm = sectionProgress("money"), pi = sectionProgress("invest");
  const cs = (doneN && pi.done > pm.done) ? "invest" : "money", cn = sectionNext(cs);
  const contHtml = cn ? `<a class="card continue-card" href="#lesson/${cn.id}">
    <span class="cc-ic" aria-hidden="true">${doneN ? "▶️" : "🚀"}</span>
    <span class="cc-txt"><span class="small muted">${doneN ? "המשך מאיפה שעצרת" : "מתחילים כאן"} · ${SECTIONS[cs].name}</span><b>${esc(cn.title)}</b></span>
    <span class="btn small">${doneN ? "המשך ←" : "להתחלה ←"}</span></a>` : "";
  const healthHtml = (window.healthLast && healthLast()) ? "" :
    `<a class="card health-banner slim" href="#health"><span aria-hidden="true">🩺</span><span><b>בדיקת בריאות פיננסית · 3 דקות</b><br><span class="small muted">10 שאלות, ציון ושלושה צעדים. נשמר רק בדפדפן שלכם.</span></span><span class="btn small ghost">לבדיקה ←</span></a>`;
  const quick = [["🛠️", "כלים ומחשבונים", "#tools"], ["📰", "סקירת השבוע", "#weekly"], ["📖", "מילון מונחים", "#glossary"], ["🧭", "מפת האתר", "#sitemap"]];

  app().innerHTML = `
  ${contHtml}
  <section class="card hero" aria-labelledby="heroTitle">
    <div class="hero-grid" aria-hidden="true"></div>
    <div>
      <span class="eyebrow">חינם · בעברית · בלי הרשמה</span>
      <h1 id="heroTitle">לנהל כסף נכון, <span>ולהתחיל להשקיע</span></h1>
      <p class="muted">קורס חינמי בעברית, מאפס, במיוחד לצעירים ולרווקים. באתר שני עולמות נפרדים: <b>ניהול כסף אישי</b> (הבסיס) ו<b>השקעות ומניות</b> (אחרי שהבסיס מסודר). בוחרים איפה להתחיל.</p>
      <div class="row mt">
        <a class="btn" href="#moneyhub">💰 לסדר את הכסף</a>
        <a class="btn ghost" href="#investhub">📈 ללמוד להשקיע</a>
      </div>
      <ul class="trust"><li><b>${lessons.length}</b>שיעורים</li><li><b>20+</b>כלים אינטראקטיביים</li><li><b>✓</b>בלי הרשמה, הכול נשמר אצלכם</li></ul>
      <p class="small mt"><a href="#start">לא בטוחים איפה להתחיל? תוכנית אישית</a></p>
    </div>
    ${window.heroPlayHtml ? heroPlayHtml() : `<blockquote class="quote">"${q[0]}"<span class="who">— ${q[1]}</span></blockquote>`}
  </section>

  ${healthHtml}
  <nav class="quick-links" aria-label="קיצורי דרך">${quick.map(q => `<a href="${q[2]}"><span aria-hidden="true">${q[0]}</span>${q[1]}</a>`).join("")}</nav>

  <h2>שני עולמות, כל אחד לעצמו</h2>
  <div class="worlds">${world("money")}${world("invest")}</div>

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

  <details class="card mt">
    <summary>⚙️ התאמת מסלול הלימוד${State.data.track !== "all" ? ` · נבחר: ${TRACKS[State.data.track].name}` : ""}</summary>
    <p class="small muted mt">המסלול קובע אילו שלבים מסומנים כ"שלך" ומה "השיעור הבא" בעולם ההשקעות. תמיד אפשר ללמוד הכול.</p>
    <div class="track-grid" role="group" aria-label="בחירת מסלול לימוד">
      ${Object.entries(TRACKS).map(([k, t]) => `<button type="button" class="track" data-track="${k}" aria-pressed="${State.data.track === k}">
        <span aria-hidden="true" style="font-size:1.5rem">${t.icon}</span><b>${t.name}</b><span class="small muted">${t.desc}</span></button>`).join("")}
    </div>
  </details>`;

  if (window.initHeroPlay) initHeroPlay();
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
Routes.path = function (sec) {
  const section = sec === "money" ? "money" : "invest", SEC = SECTIONS[section];
  const PS = PARTS.filter(p => p.section === section), secLevelIds = PS.flatMap(p => p.levels);
  const secLessons = ALL_LESSONS().filter(l => secLevelIds.includes(l.levelId));
  const track = TRACKS[State.data.track];
  app().innerHTML = `
    <h1>${SEC.icon} ${SEC.pathName}</h1>
    ${sectionChips(section)}
    <p class="muted">${PS.length} חלקים · ${secLevelIds.length} שלבים · ${secLessons.length} שיעורים. שיעור נחשב שהושלם כשעוברים את הבוחן ב-70% ומעלה. מסלול נוכחי: <b>${track.icon} ${track.name}</b> (<a href="#home">שינוי</a>)</p>
    <div class="row mb">
      <div class="field" style="flex:1;min-width:240px">
        <label for="pathSearch">חיפוש בשיעורי ${SEC.name}</label>
        <input id="pathSearch" type="search" placeholder="${section === "money" ? "למשל: תקציב, ריבית, פנסיה, כרית..." : "למשל: ROIC, דיבידנד, קרן מדד, בועה..."}" autocomplete="off" />
      </div>
      <label class="row small" style="margin-top:22px;cursor:pointer"><input type="checkbox" id="onlyOpen" /> רק שיעורים שלא הושלמו</label>
    </div>
    <div class="row small mb"><button type="button" class="btn ghost small" id="openAll">פתח את כל השלבים</button><button type="button" class="btn ghost small" id="closeAll">סגור הכול</button>
      ${section === "invest" ? '<a class="btn ghost small" href="#capstone">🎓 פרויקט גמר ותעודה</a>' : ""}<a class="btn ghost small" href="#sitemap">🧭 מפת האתר</a></div>
    <div id="searchOut" aria-live="polite"></div>
    <div id="levelsOut"></div>
    <div class="row mt"><span class="spacer"></span><button class="btn ghost small" type="button" onclick="resetProgress()">איפוס התקדמות</button></div>`;

  // השלב שבו ממשיכים (הראשון שיש בו שיעור שלא הושלם, במסלול הנוכחי)
  const secLevels = window.CURRICULUM.filter(lv => secLevelIds.includes(lv.id));
  const current = secLevels.find(lv => inTrack(lv.id) && !lvLessonsDone(lv)) || secLevels[0];

  const drawLevels = (forceOpen) => {
    const only = $("#onlyOpen").checked;
    const html = PS.map(p => {
      const pr = partProgress(p);
      const levels = p.levels.map(id => window.CURRICULUM.find(l => l.id === id)).map(lv => {
        const i = lvNo(lv.id) - 1;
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

  const index = secLessons.map(l => ({ l, text: stripHtml(l.body + " " + l.takeaways.join(" ")) }));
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
  ["💰 ניהול כסף", [["🏠", "סקירת ניהול כסף", "moneyhub", "כל הכלים והקורס במקום אחד"], ["🩺", "בדיקת בריאות פיננסית", "health", "ציון ושלושה צעדים"], ["🪜", "סולם הכסף", "ladder", "שבעה שלבים והצעד הבא"], ["🏁", "אתגר 30 יום", "challenge", "משימה קטנה ביום"], ["🗓️", "בדיקת רבעון", "quarter", "טקס כספי של 20 דקות"], ["💸", "התנהלות כספית", "finance", "תמונת מצב ותוכנית"], ["💰", "תקציב, חובות, כמה לחסוך ועוד", "money", "כלי ניהול כסף"], ["🎓", "מסלול 12 חודשים לצעירים", "youth", "צעד אחר צעד"], ["🎲", "תרחישי חיים", "lifegame", "מה הייתם עושים?"], ["🗺️", "שיעורי ניהול כסף", "path/money", "הקורס בניהול כסף"]]],
  ["📈 השקעות ומניות", [["🏠", "סקירת השקעות ומניות", "investhub", "הקורס, הכלים והשוק במקום אחד"], ["🗺️", "מסלול השקעות", "path", "כל שיעורי ההשקעות"], ["🎬", "קורס מוקרן", "watch", "כל השיעורים כמצגת מוקרנת"], ["🧮", "מחשבונים", "tools", "DCF, פוזיציה, יחסים, ריבית דריבית"], ["📜", "החוקה האישית שלי", "charter", "כללי השקעה כתובים מראש"], ["🧪", "סבלנות לסיכון", "risk", "יכולת מול נכונות"], ["🧱", "בניית תיק", "assets", "במה להתמקד"], ["⚖️", "השוואת עלויות", "compare", "קרנות וברוקרים"], ["💼", "מבחן קיצון לתיק", "portfolio", "תרחיש ירידה"], ["🧠", "אימון יומי", "practice", "חזרה מרווחת"], ["🧬", "איזה סגנון משקיע אתה?", "style", "שאלון קצר"], ["🕰️", "מכונת הזמן", "timemachine", "האם היית שורד משבר?"]]],
  ["📰 מהשוק", [["🏠", "סקירת השבוע", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/overview", "מצב השוק ועשר המניות במבט אחד"], ["🏢", "ניתוח פונדמנטלי", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/fundamental", "שווי, חפיר ומחיר"], ["📉", "ניתוח טכני", "weekly/" + ((window.WEEKLY_MANIFEST || [])[0] || "") + "/technical", "מגמה וסיכון"], ["🗞️", "מהדורה יומית", "news", "חדשות ומניות עם מקורות"]]],
  ["📖 ידע", [["📚", "ספריית המשקיע", "library", "ספרים קלאסיים"], ["📜", "ציר הזמן של השווקים", "timeline", "400 שנה של בועות וקריסות"], ["📐", "דף נוסחאות", "formulas", "כל הנוסחאות"], ["📖", "מילון מונחים", "glossary", "חיפוש מונחים"], ["❓", "שאלות נפוצות", "faq", "תשובות למתחילים"]]],
  ["👤 אישי", [["📊", "ההתקדמות שלי", "progress", "ציונים, גיבוי ושחזור"], ["🛡️", "אמינות ותיקונים", "about", "איך נבדק התוכן"], ["♿", "הצהרת נגישות", "accessibility", "מה נעשה ומה המגבלות"]]]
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
      <ol class="sitemap-list">${PARTS.map(p => `<li><a href="${p.section === "money" ? "#path/money" : "#path"}"><span aria-hidden="true">${p.icon}</span> <b>${esc(p.title)}</b></a><span class="small muted">${esc(p.desc)}</span></li>`).join("")}</ol></section>`;
};

// ===================== ניווט תחתון בטלפון =====================
window.addEventListener("load", () => {
  const more = $("#bnMore");
  if (more) more.onclick = () => { $("#menuBtn").click(); window.scrollTo({ top: 0, behavior: "smooth" }); };
});
