// ===================================================================
//  מערכת אייקונים: מחליפה אימוג'ים דקורטיביים באייקוני קו אחידים ומקצועיים.
//  פועל בזמן ריצה על הטקסט שמוצג (בלי לשנות את התוכן עצמו).
//  אימוג'ים בעלי משמעות (נקודות סטטוס, סימוני נכון/לא נכון) מוצגים כרכיבים מעוצבים.
// ===================================================================
(function () {
  const I = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    coins: '<circle cx="12" cy="12" r="8.5"/><path d="M14.7 9.4c-.4-1-1.4-1.6-2.7-1.6-1.6 0-2.7.8-2.7 2 0 3 5.4 1.4 5.4 4.2 0 1.2-1.2 2-2.7 2-1.4 0-2.4-.6-2.8-1.6M12 6.5v1.3M12 16.2v1.3"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><path d="M4 7.5V17a2.5 2.5 0 0 0 2.5 2.5H19a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z"/><circle cx="16" cy="13.5" r="1"/>',
    trendUp: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    trendDown: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
    barChart: '<path d="M5 20V11M12 20V4M19 20v-6"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    alert: '<path d="M12 4l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.01"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    ladder: '<path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/>',
    book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    scale: '<path d="M12 4v16M6 20h12M5 7h14"/><path d="M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3c0 4 4 5 4 9s-4 5-4 9M16 3c0 4-4 5-4 9s4 5 4 9"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 5.5a3.2 3.2 0 0 1 0 6M18 14.8c2 .6 3.3 2.2 3.5 5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
    news: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    pie: '<path d="M12 3v9h9"/><path d="M20.5 15A9 9 0 1 1 9 3.5"/>',
    pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5L13.5 13.5 8.5 15.5 10.5 10.5z"/>',
    percent: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    bank: '<path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2.8 2 1.8 2.4C11 9 11.5 6 12 3z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1.5C4 10 6 11 8 11M16 6h4v1.5c0 2.5-2 3.5-4 3.5M12 13v4M8.5 21h7M10 17h4v4h-4z"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1.5V5.5A2.5 2.5 0 0 0 9 4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1.5V5.5A2.5 2.5 0 0 1 15 4z"/>',
    pencil: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
    scroll: '<path d="M7 4h11v13a3 3 0 0 1-3 3H6a3 3 0 0 0 3-3V4z"/><path d="M9 4H7a3 3 0 0 0-3 3v1h5M11 9h4M11 12.5h4"/>',
    briefcase: '<rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 13h18"/>',
    building: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8h.01M12 8h.01M15 8h.01M9 12h.01M12 12h.01M15 12h.01M10 20.5V17h4v3.5"/>',
    leaf: '<path d="M12 21v-9"/><path d="M12 12C12 7.5 8.5 5 4 5c0 4.5 2.5 7 8 7zM12 14c0-3.5 2.5-6 8-6 0 4-2.5 6-8 6z"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c.7-4 3.5-6 7.5-6s6.8 2 7.5 6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    access: '<circle cx="12" cy="4.8" r="1.8"/><path d="M5 8.5l7 1 7-1M12 9.5v5l-3 6M12 14.5l3 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5L10 15.5z"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7.5 15h9"/>',
    sigma: '<path d="M18 5H6l6 7-6 7h12"/>'
  };
  // אימוג'י -> אייקון (מה שלא מופיע כאן מוסר מהתצוגה)
  const M = {
    "🏠": "home", "🏡": "home", "💰": "coins", "🪙": "coins", "💸": "wallet", "👛": "wallet", "📈": "trendUp", "📉": "trendDown", "📊": "barChart",
    "🛡": "shield", "🎯": "target", "📅": "calendar", "🗓": "calendar", "🪜": "ladder", "📚": "book", "📖": "book", "📘": "book", "📓": "book", "🧮": "calc",
    "⚖": "scale", "🧱": "layers", "🧬": "layers", "⏱": "clock", "🕰": "clock", "⏰": "clock", "⏳": "hourglass", "⌛": "hourglass", "✨": "spark", "🚀": "spark",
    "🎉": "spark", "⚡": "bolt", "💪": "bolt", "🏁": "flag", "🔒": "lock", "👥": "users", "🔍": "search", "🔬": "search", "🕵": "search", "⚙": "gear",
    "🗞": "news", "📰": "news", "📡": "news", "🌍": "globe", "🌎": "globe", "🌐": "globe", "🥧": "pie", "🩺": "pulse", "🎓": "cap", "🧭": "compass",
    "🏦": "bank", "💳": "card", "🎲": "dice", "🔥": "flame", "🏆": "trophy", "🥇": "trophy", "🥈": "trophy", "🥉": "trophy", "🏅": "trophy", "👑": "trophy",
    "🧠": "brain", "📝": "pencil", "✏": "pencil", "📜": "scroll", "💼": "briefcase", "🏢": "building", "🌱": "leaf", "🌿": "leaf", "🌳": "leaf", "👤": "user",
    "👁": "eye", "♿": "access", "☰": "menu", "🔔": "bell", "⭐": "star", "🎬": "play", "📄": "file", "🧪": "flask", "📐": "sigma", "🧩": "layers",
    "★": "star", "☆": "star", "💡": "bulb", "🛡️": "shield", "✅": "checkCircle", "✔": "check", "❌": "x", "⚠": "alert", "💬": "news"
  };
  const DOT = { "🟢": "g", "🟡": "y", "🔴": "r", "🟠": "y", "🔵": "b", "⚪": "n" };
  const KEEP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "OPTION", "SELECT", "TITLE", "NOSCRIPT", "CODE", "PRE", "SVG", "CANVAS"]);
  const RE = /(\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}]{2}|[☰✔])(️|‍\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu;
  const PLAIN = new Set(["©", "®", "™", "ℹ", "↔", "↕", "↩", "↪", "‼", "⁉"]);

  window.ico = function (name, cls) {
    return `<svg class="ico${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[name] || ""}</svg>`;
  };
  function convert(node) {
    const t = node.nodeValue; if (!t || !RE.test(t)) { RE.lastIndex = 0; return; }
    RE.lastIndex = 0;
    const parent = node.parentNode; if (!parent) return;
    if (KEEP.has(parent.nodeName.toUpperCase()) || parent.closest(".keep-emoji")) {
      node.nodeValue = t.replace(RE, m => (PLAIN.has([...m][0]) ? m : "")).replace(/ {2,}/g, " "); return;
    }
    const frag = document.createDocumentFragment(); let last = 0, m;
    while ((m = RE.exec(t))) {
      if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      const key = m[0].replace(/️/g, "");
      const base = [...key][0];
      const span = document.createElement("span");
      if (PLAIN.has(base)) { frag.appendChild(document.createTextNode(m[0])); last = m.index + m[0].length; continue; }
      if (DOT[base]) { span.className = "dot dot-" + DOT[base]; span.setAttribute("aria-hidden", "true"); frag.appendChild(span); }
      else if (M[key] || M[base]) {
        const nm = M[key] || M[base];
        span.className = "ico-w" + (nm === "checkCircle" ? " ok" : nm === "x" ? " bad" : nm === "alert" ? " warn" : "");
        span.innerHTML = window.ico(nm); span.setAttribute("aria-hidden", "true"); frag.appendChild(span);
      }
      last = m.index + m[0].length;
      // רווח אחרי אימוג'י שהוסר
      if (!DOT[base] && !(M[key] || M[base]) && t[last] === " " && (m.index === 0 || t[m.index - 1] === " ")) last++;
    }
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    parent.replaceChild(frag, node);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { convert(root); return; }
    if (root.nodeType !== 1) return;
    if (KEEP.has(root.nodeName.toUpperCase())) {
      if (root.nodeName === "OPTION" && root.firstChild) convert(root.firstChild);
      if (root.nodeName === "SELECT") root.querySelectorAll("option").forEach(o => o.firstChild && convert(o.firstChild));
      return;
    }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(convert);
  }
  window.iconify = walk;
  let queued = new Set(), pending = false;
  const flush = () => { pending = false; const nodes = [...queued]; queued.clear(); nodes.forEach(n => { if (n.isConnected) walk(n); }); };
  function start() {
    walk(document.body);
    new MutationObserver(ms => {
      ms.forEach(m => { m.addedNodes.forEach(n => queued.add(n)); if (m.type === "characterData") queued.add(m.target); });
      if (!pending) { pending = true; setTimeout(flush, 24); }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
