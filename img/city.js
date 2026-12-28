// The city field: a list of all cities and towns in India, narrowed down by the first letters. The list is fetched when somebody goes to the field.
// It lies in img/ because casso.zedacin.com only passes on casso.js, img/ and fonts/.
"use strict";
(() => {
  const box = document.getElementById("city"), list = document.getElementById("cityList");
  if (!box || !list) return;
  let all = null, asked = false, at = -1, shown = [];
  const plain = (s) => s.toLowerCase().replace(/[^a-z]/g, "");
  const find = (typed) => {
    const q = plain(typed);
    if (!q) return self.TOWNS.first.map((f) => all.find((t) => t.name === f)).filter(Boolean);
    const exact = [], starts = [];
    for (const t of all) if (t.keys.includes(q)) exact.push(t); else if (t.keys.some((k) => k.startsWith(q))) starts.push(t);
    return [...exact, ...starts].slice(0, 30);
  };
  const close = () => { list.hidden = true; at = -1; box.setAttribute("aria-expanded", "false"); box.removeAttribute("aria-activedescendant"); };
  const mark = (i) => {
    at = i;
    [...list.children].forEach((o, n) => { o.setAttribute("aria-selected", String(n === i)); if (n === i) { o.scrollIntoView({ block: "nearest" }); box.setAttribute("aria-activedescendant", o.id); } });
  };
  const open = () => {
    if (!all) return;
    shown = find(box.value);
    if (!shown.length || (shown.length === 1 && shown[0].name === box.value)) return close();
    list.replaceChildren(...shown.map((t, i) => {
      const o = document.createElement("li"), s = document.createElement("small");
      o.id = "town" + i; o.setAttribute("role", "option"); o.setAttribute("aria-selected", "false"); o.textContent = t.name;
      if (t.state !== t.name) { s.textContent = t.state; o.append(s); }
      return o;
    }));
    list.hidden = false; list.scrollTop = 0; at = -1; box.setAttribute("aria-expanded", "true"); box.removeAttribute("aria-activedescendant");
  };
  const take = (i) => { box.value = shown[i].name; box.dispatchEvent(new Event("input", { bubbles: true })); close(); };
  const fetchList = () => {
    if (asked) return open();
    asked = true;
    const s = document.createElement("script"); s.src = "img/towns.js?v=1";
    s.onload = () => {
      all = self.TOWNS.raw.split("\n").map((l) => { const [name, state, said = ""] = l.split("|"); return { name, state: self.TOWNS.states[state], keys: [name, ...said.split(",")].map(plain).filter(Boolean) }; });
      if (document.activeElement === box) open();
    };
    s.onerror = () => { asked = false; }; // typing it by hand still works
    document.head.append(s);
  };
  box.addEventListener("focus", fetchList);
  box.addEventListener("click", () => { if (list.hidden) open(); });
  box.addEventListener("input", (e) => { if (e.isTrusted) open(); });
  box.addEventListener("keydown", (e) => {
    if (list.hidden) { if (e.key === "ArrowDown") { e.preventDefault(); open(); } return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); mark((at + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length); }
    else if (e.key === "Enter" && at >= 0) { e.preventDefault(); take(at); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
  });
  list.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") e.preventDefault(); }); // the field keeps the cursor
  list.addEventListener("click", (e) => { const o = e.target.closest("li"); if (o) take([...list.children].indexOf(o)); });
  document.addEventListener("pointerdown", (e) => { if (!list.contains(e.target) && e.target !== box) close(); });
  box.addEventListener("blur", () => setTimeout(() => {
    if (document.activeElement === box) return;
    const q = plain(box.value), t = all && q && all.find((x) => x.keys.includes(q)); // "bangalore" typed by hand is Bengaluru
    if (t && t.name !== box.value) { box.value = t.name; box.dispatchEvent(new Event("input", { bubbles: true })); }
    if (!list.matches(":hover")) close();
  }, 200));
})();
