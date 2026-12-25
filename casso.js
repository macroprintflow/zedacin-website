// The landing page: a person who appears out of the dark and smiles after a pause, and one short form.
// Nothing is saved in the browser and nothing is sent until the form is.
(() => {
const API = "https://qqyynunyxicsokupdava.supabase.co/rest/v1/rpc/", KEY = "sb_publishable_cnxG1HY-8BSa9Htl_I4KpA_TfPK0WU4";
const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

/* The person. She smears into place, keeps drifting a little, and after a pause she smiles. */
const PEOPLE = [{ src: "img/w1.webp", x: 0.5, y: 0.56 }, { src: "img/w2.webp", x: 0.5, y: 0.56 }];
const canvas = $("stage"), hero = $("top"), still = $("still");
const stage = (() => {
  let gl = null;
  try { gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); } catch { gl = null; }
  if (!gl) { canvas.remove(); let n = 0; return { show(i) { still.style.transition = "opacity .5s"; still.style.opacity = 0; const my = ++n; setTimeout(() => { if (my === n) { still.src = PEOPLE[i].src; still.style.opacity = 1; } }, 320); }, drag() {}, back() {}, count: PEOPLE.length }; }
  still.remove();
  const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FS = `precision highp float;
uniform sampler2D a,b;uniform vec4 boxA,boxB;uniform vec2 size,fade;uniform float t,ampA,ampB,inA,inB,low;
float grain(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 smear(sampler2D s,vec4 box,vec2 p,float amp,float g){
  float y=(p.y-box.y)/box.w;
  float wave=sin(y*6.+t*.7)+.6*sin(y*15.-t*.95)+.35*sin(y*53.+t*1.4);
  float env=smoothstep(.14,.34,y)*(1.-smoothstep(.74,1.,y));
  float d=amp*(.62+.38*wave/1.95)*env/box.z;
  float lean=sin(t*.42)*amp*.16*(1.-smoothstep(.1,.7,y))/box.z;
  vec2 q=vec2((p.x-box.x)/box.z+lean,y);
  vec3 sum=vec3(0.),all=vec3(0.);
  for(int i=0;i<16;i++){
    float k=(float(i)+g-.5)/15.*1.35;k=max(k,0.);
    float x=q.x+d*k;
    vec3 c=texture2D(s,vec2(clamp(x,0.,1.),clamp(y,0.,1.))).rgb*smoothstep(0.,.07,x)*smoothstep(0.,.07,1.-x);
    vec3 w=vec3(1.-.72*k/1.35,k<=1.?1.-.72*k:0.,k<=.62?1.-.72*k/.62:0.);
    sum+=c*w;all+=w;
  }
  return sum/all;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  float g=grain(p);vec3 c=vec3(0.);
  if(inA>.003)c+=smear(a,boxA,p,ampA,g)*inA;
  if(inB>.003)c+=smear(b,boxB,p,ampB,g)*inB;
  c*=(1.-smoothstep(fade.x,fade.y,p.y))*(1.-low);
  gl_FragColor=vec4(c+(g-.5)/255.,1.);
}`;
  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, make(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ["a", "b", "boxA", "boxB", "size", "fade", "t", "ampA", "ampB", "inA", "inB", "low"]) U[n] = gl.getUniformLocation(pr, n);
  gl.uniform1i(U.a, 0); gl.uniform1i(U.b, 1);
  const tex = PEOPLE.map(() => null);
  const load = (i) => tex[i] || (tex[i] = new Promise((done) => { const im = new Image(); im.onload = () => {
    const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    done(x); }; im.onerror = () => done(null); im.src = PEOPLE[i].src; }));
  let dim = 0, dimTo = 0, W = 0, H = 0, dpr = 1, wide = false, cur = null, old = null, pull = 0, pullTo = 0, seenOnScreen = true, last = 0, clock = 0, raf = 0;
  function fit() {
    W = hero.clientWidth; H = hero.clientHeight; wide = W >= 900;
    dpr = Math.min(devicePixelRatio || 1, 1.6, Math.sqrt(1.9e6 / (W * H)));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
  }
  /** Where a picture goes: the head sits above the words on a phone and beside them on a computer. */
  function box(f) {
    const h = (wide ? 1.22 : 0.80) * H, w = h * 2 / 3, cx = wide ? W * 0.71 : W * 0.5, cy = wide ? H * 0.47 : H * 0.265;
    return [cx - f.x * w, cy - f.y * h, w, h].map((v) => v * dpr);
  }
  function draw(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; clock += dt; pull += (pullTo - pull) * Math.min(1, dt * 12); dim += (dimTo - dim) * Math.min(1, dt * 5);
    const unit = (wide ? 1.7 : 1) * dpr, drift = calm ? 0 : 13 * (0.72 + 0.28 * Math.sin(clock * 0.55));
    const put = (s, at, slot, fIn, amp) => { gl.activeTexture(slot); gl.bindTexture(gl.TEXTURE_2D, s ? s.tex : cur.tex); gl.uniform4fv(U["box" + at], box(PEOPLE[(s || cur).i])); gl.uniform1f(U["in" + at], s ? fIn : 0); gl.uniform1f(U["amp" + at], amp * unit); };
    if (cur) {
      cur.age += dt; const slow = cur.first ? 2.1 : 3.9, rush = calm || cur.soft ? 0 : (cur.first ? 300 : 240) * Math.exp(-cur.age * slow);
      const span = cur.soft ? 0.9 : cur.first ? 1.1 : 0.42, come = Math.min(1, cur.age / span), shown = come * come * (3 - 2 * come), gone = old && old.soft ? 0.9 : 0.34;
      if (old) { old.age += dt; if (old.age > gone) old = null; }
      const leave = old ? (old.soft ? 1 - shown : 1 - Math.min(1, old.age / gone)) : 0;
      put(old, "A", gl.TEXTURE0, leave, old ? (old.soft ? drift + pull : calm ? 0 : -(drift + 300 * Math.pow(old.age / gone, 2))) : 0);
      put(cur, "B", gl.TEXTURE1, shown, drift + rush + pull);
      gl.uniform2f(U.size, canvas.width, canvas.height); gl.uniform1f(U.t, clock); gl.uniform1f(U.low, wide ? 0 : 0.5 * dim);
      gl.uniform2f(U.fade, (wide ? 0.72 : 0.38 - 0.22 * dim) * canvas.height, (wide ? 1.0 : 0.70 - 0.08 * dim) * canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (seenOnScreen && !document.hidden && !(calm && cur && cur.age > 2 && !old && Math.abs(dimTo - dim) < 0.01)) raf = requestAnimationFrame(draw);
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };
  fit(); addEventListener("resize", () => { fit(); wake(); }); document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });
  if ("IntersectionObserver" in window) new IntersectionObserver((e) => { seenOnScreen = e[0].isIntersecting; if (seenOnScreen) wake(); }).observe(hero);
  let asked = 0;
  return {
    count: PEOPLE.length,
    /** `soft` changes only the face: no smear, one picture melts into the other. */
    async show(i, soft = false) { const my = ++asked, x = await load(i); if (!x || my !== asked || (cur && cur.i === i)) return; old = cur ? { ...cur, age: 0, way: 1, soft } : null; cur = { tex: x, i, age: 0, way: 1, first: !old, soft }; wake(); PEOPLE.forEach((_, k) => load(k)); },
    drag(px) { pullTo = px; wake(); },
    /** Behind the form the picture steps back, so the words stay easy to read. */
    back(on) { dimTo = on ? 1 : 0; wake(); },
  };
})();

/* First a look. Half a second to wonder. Then the smile, and the second half of the sentence. */
stage.show(0);
const smile = () => { hero.classList.add("smiled"); stage.show(1, true); };
setTimeout(smile, calm ? 0 : 1500);
if (canvas.isConnected && !calm) addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") stage.drag((e.clientX / innerWidth - 0.5) * 40); });

/* Three states of the first screen. The link in the Instagram bio opens the form at once (#join).
   Further down the page the same form opens in a sheet, so nobody loses their place. */
const sheet = $("sheet"), panel = $("form").parentNode;
const show = (id) => {
  for (const x of ["hello", "form", "done"]) { const el = $(x); if (sheet.open && x === "hello") continue; el.hidden = x !== id; el.classList.toggle("in", x === id); }
  if (sheet.open) return;
  hero.classList.toggle("open", id !== "hello"); stage.back(id !== "hello"); dispatchEvent(new Event("resize"));
};
function openForm(focus) {
  const state = $("done").hidden ? "form" : "done";
  if (sheet.showModal && scrollY > hero.offsetHeight * 0.6) { sheet.append($("form"), $("done")); sheet.showModal(); show(state); }
  else { show(state); scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); }
  if (focus) $(state === "form" ? "joinTitle" : "doneTitle").focus({ preventScroll: true });
}
sheet.addEventListener("close", () => { const y = scrollY; panel.append($("form"), $("done")); show($("done").hidden ? "hello" : "done"); scrollTo({ top: y, behavior: "instant" }); });
sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
/* The stores. The links live once, in the first screen of the page; while one is "#", its button doesn't show (see the style). */
const STORE = {}; for (const a of hero.querySelectorAll(".store")) { const link = a.getAttribute("href"); if (link.startsWith("https://")) STORE[a.dataset.store] = link; }
for (const a of document.querySelectorAll(".again .store")) if (STORE[a.dataset.store]) a.href = STORE[a.dataset.store];
const live = Object.keys(STORE).length > 0;
const mine = /iPhone|iPad|iPod/.test(navigator.userAgent) ? "apple" : /Android/.test(navigator.userAgent) ? "google" : null;
/** After launch a button leads to this phone's store, or to both buttons on a computer. Whoever's store isn't there yet still gets the waitlist. */
function join(asked) {
  if (!live || asked || (mine && !STORE[mine])) return openForm(true);
  if (mine) location.href = STORE[mine]; else scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
}
for (const a of document.querySelectorAll('a[href="#join"]')) a.addEventListener("click", (e) => { e.preventDefault(); join("form" in a.dataset); });
$("back").addEventListener("click", () => { if (sheet.open) return sheet.close(); show("hello"); $("open").focus({ preventScroll: true }); });
/* A small Join button stays in reach, except where there already is one on screen. */
if ("IntersectionObserver" in window) {
  const near = new Set(), o = new IntersectionObserver((es) => { for (const e of es) e.isIntersecting ? near.add(e.target) : near.delete(e.target); $("float").classList.toggle("on", !near.size); });
  for (const e of [hero, ...document.querySelectorAll(".yours, .again")]) o.observe(e);
}
if (location.hash === "#join" && !live) { openForm(false); }

const PROBLEM = {
  adults_only: "Casso is for people who are 18 or older.", invalid_age: "Write your age in numbers", invalid_email: "Check your email address", invalid_city: "Write your city in English letters",
  instagram_invalid: "That doesn't look like an Instagram name", rate_limited: "Too many sign-ups from this connection. Please try again in an hour.",
};
const FIELD = { invalid_email: "email", invalid_city: "city", invalid_age: "age", adults_only: "age", instagram_invalid: "instagram" };
const val = (id) => $(id).value.trim(), name = () => val("instagram").replace(/^(https?:\/\/)?(www\.)?(instagram\.com\/)?@?|[/?].*$/gi, "");
/** What is wrong with a field, or nothing. */
const wrong = {
  email: () => (/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(val("email")) ? "" : "invalid_email"),
  age: () => (!/^\d{1,2}$/.test(val("age")) ? "invalid_age" : +val("age") < 18 ? "adults_only" : ""),
  city: () => (/^[A-Za-z][A-Za-z .'-]{1,39}$/.test(val("city")) ? "" : "invalid_city"),
  instagram: () => (!name() || /^[a-z0-9._]{1,30}$/i.test(name()) ? "" : "instagram_invalid"),
};
const FIELDS = Object.keys(wrong), who = [...$("who").querySelectorAll("[data-v]")];
let busy = false, gender = null;
/** The button wakes up when everything is filled in properly. What was typed is never cleared by a problem. */
const ready = () => { $("send").disabled = busy || !gender || FIELDS.some((f) => wrong[f]()); };
function mark(id, text) { const e = $(id + "Err"); e.textContent = text; e.hidden = !text; if (text) $(id).setAttribute("aria-invalid", "true"); else $(id).removeAttribute("aria-invalid"); }
function problem(text) { const e = $("err"); e.textContent = text; e.hidden = !text; }
for (const id of FIELDS) {
  $(id).addEventListener("input", () => { if (id === "age") $(id).value = $(id).value.replace(/\D/g, ""); if (!wrong[id]() || !$(id).value) mark(id, ""); problem(""); ready(); });
  $(id).addEventListener("blur", () => { if (val(id) && wrong[id]()) mark(id, PROBLEM[wrong[id]()]); });
}
const choose = (b) => { gender = b ? b.dataset.v : null; who.forEach((x, i) => { x.setAttribute("aria-checked", String(x === b)); x.tabIndex = b ? (x === b ? 0 : -1) : i ? -1 : 0; }); problem(""); ready(); };
who.forEach((b, i) => {
  b.addEventListener("click", () => choose(b));
  b.addEventListener("keydown", (e) => { const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return; e.preventDefault(); const next = who[(i + step + who.length) % who.length]; choose(next); next.focus(); });
});
choose(null); // a browser can bring back what was typed before
async function send(fn, body) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
  try { return await fetch(API + fn, { method: "POST", signal: stop.signal, headers: { apikey: KEY, "content-type": "application/json" }, body: JSON.stringify(body) }); } finally { clearTimeout(timer); }
}
/** After applying: what the server has to say to this person, if anything. */
function thank({ offer: o }) {
  $("doneTitle").textContent = o ? o.title : "You're on the list.";
  $("gift").hidden = !o;
  if (!o) return;
  $("was").hidden = $("wasSaid").hidden = !o.was;
  $("was").textContent = o.was || ""; $("wasSaid").textContent = o.was ? `Not ${o.was}, but ` : "";
  $("now").textContent = o.now; $("gift1").classList.toggle("price", !!o.was);
  $("gift2").textContent = o.body; $("gift3").textContent = o.small;
}
const from = (new URLSearchParams(location.search).get("s") || "").slice(0, 24) || null; // which of our links this was
$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (busy) return;
  for (const f of FIELDS) if (wrong[f]()) { mark(f, PROBLEM[wrong[f]()]); return $(f).focus(); }
  if (!gender) return who[0].focus();
  const b = $("send"); busy = true; ready(); b.textContent = "One moment"; problem("");
  try {
    const r = await send("waitlist_join", { p_email: val("email"), p_gender: gender, p_age: +val("age"), p_city: val("city").replace(/\s+/g, " "), p_instagram: name() || null, p_source: from, p_trap: $("trap").value || null });
    if (!r.ok) {
      const m = ((await r.json().catch(() => null)) || {}).message, at = FIELD[m];
      if (at) { mark(at, PROBLEM[m]); $(at).focus(); } else problem(PROBLEM[m] || "That didn't go through. Please try again.");
      return;
    }
    thank((await r.json().catch(() => null)) || {});
    show("done"); scrollTo({ top: 0, behavior: "instant" }); $("doneTitle").focus({ preventScroll: true }); $("form").reset(); choose(null); stage.show(1, true);
  } catch { problem("That didn't go through. Check your connection and try again."); } finally { busy = false; b.textContent = "Join the waitlist"; ready(); }
});
/* The link at the bottom of our emails: casso.zedacin.com/#leave=... Nothing is deleted until the button is pressed. */
const ticket = (/^#leave=([0-9a-f-]{36})$/i.exec(location.hash) || [])[1], bye = $("leave");
if (ticket) {
  history.replaceState(null, "", location.pathname + location.search); bye.showModal ? bye.showModal() : bye.setAttribute("open", "");
  $("leaveNo").addEventListener("click", () => bye.close());
  $("leaveYes").addEventListener("click", async () => {
    const b = $("leaveYes"), err = $("leaveErr"); b.disabled = true; b.textContent = "One moment"; err.hidden = true;
    try {
      if (!(await send("waitlist_leave", { p_token: ticket })).ok) throw 0;
      $("leaveTitle").textContent = "Done. You're off the list."; $("leaveText").textContent = "Your application is deleted. We won't email you again."; b.hidden = true; $("leaveNo").textContent = "Close"; $("leaveTitle").focus();
    } catch { err.textContent = "That didn't go through. Check your connection and try again."; err.hidden = false; b.disabled = false; b.textContent = "Take me off"; }
  });
}
$("share").addEventListener("click", async () => {
  const link = "https://casso.zedacin.com/?s=friend", b = $("share");
  if (navigator.share) { try { await navigator.share({ title: "Casso", text: "Dating for people who say what they want.", url: link }); } catch { /* closed without sharing */ } return; }
  try { await navigator.clipboard.writeText(link); b.textContent = "Link copied"; } catch { b.textContent = link; }
});

/* Unsaid, tried out with two sample answers. Nothing here is kept or sent. */
const people = [...$("demo").querySelectorAll('[role="radiogroup"]')];
const both = () => { const yes = people.every((g) => g.querySelector('[aria-checked="true"]').textContent === "Yes"); $("both").hidden = !yes; $("none").hidden = yes; };
for (const g of people) {
  const all = [...g.querySelectorAll("button")];
  const pick = (b) => { for (const x of all) { x.setAttribute("aria-checked", String(x === b)); x.tabIndex = x === b ? 0 : -1; } both(); };
  all.forEach((b, i) => { b.tabIndex = i ? -1 : 0; b.addEventListener("click", () => pick(b)); });
  g.addEventListener("keydown", (e) => { const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return; e.preventDefault(); const next = all[(all.indexOf(document.activeElement) + step + all.length) % all.length]; pick(next); next.focus(); });
}

/* The scene further down plays when it comes on screen. */
const talk = $("talk");
if ("IntersectionObserver" in window) { const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { talk.classList.add("on"); o.disconnect(); } }, { threshold: 0.5 }); o.observe(talk); } else talk.classList.add("on");
})();
