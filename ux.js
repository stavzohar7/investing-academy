// ===================================================================
//  תפריט מלא: חלון שנפתח מכפתור "עוד" / ☰ ומרכז את כל האתר לפי נושאים
//  (נטען אחרי layout.js, משתמש ב-SITEMAP)
// ===================================================================
(function () {
  const dlg = document.createElement("dialog");
  dlg.className = "menu-sheet";
  dlg.setAttribute("aria-labelledby", "menuSheetTitle");
  document.body.appendChild(dlg);

  function render() {
    const groups = (typeof SITEMAP !== "undefined" ? SITEMAP : []).map(([title, items]) => `
      <section class="ms-group"><h3>${title}</h3>
        <ul>${items.map(i => `<li><a href="#${i[2]}"><span aria-hidden="true">${i[0]}</span><span><b>${i[1]}</b><small>${i[3] || ""}</small></span></a></li>`).join("")}</ul>
      </section>`).join("");
    dlg.innerHTML = `
      <div class="ms-head"><h2 id="menuSheetTitle">תפריט</h2>
        <button type="button" class="btn ghost small" id="msSearch">🔍 חיפוש</button>
        <button type="button" class="btn ghost small" id="msClose" aria-label="סגור תפריט">✕</button></div>
      <div class="ms-top">
        <a class="btn" href="#home">🏠 בית</a><a class="btn" href="#moneyhub">💰 ניהול כסף</a><a class="btn" href="#investhub">📈 השקעות</a><a class="btn" href="#practice">🧠 תרגול</a>
      </div>
      <div class="ms-body">${groups}</div>`;
    dlg.querySelector("#msClose").onclick = () => dlg.close();
    dlg.querySelector("#msSearch").onclick = () => { dlg.close(); const b = document.getElementById("searchBtn"); if (b) b.click(); };
  }

  function open() {
    render();
    if (!dlg.open) dlg.showModal();
  }
  // סגירה בלחיצה על קישור או על הרקע
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest("a")) dlg.close();
  });

  function bind() {
    const mb = document.getElementById("menuBtn"), bn = document.getElementById("bnMore");
    [mb, bn].forEach(b => {
      if (!b) return;
      const c = b.cloneNode(true); // מסיר את מאזיני התפריט הישנים
      b.replaceWith(c);
      c.setAttribute("aria-haspopup", "dialog"); c.removeAttribute("aria-expanded"); c.removeAttribute("aria-controls");
      c.addEventListener("click", e => { e.preventDefault(); open(); });
    });
    // "⋯ עוד" בניווט העליון פותח גם הוא את התפריט המלא
    document.querySelectorAll('#mainNav a[data-page="sitemap"]').forEach(a =>
      a.addEventListener("click", e => { e.preventDefault(); open(); }));
  }
  if (document.readyState === "complete") bind(); else window.addEventListener("load", () => setTimeout(bind, 0));
})();
