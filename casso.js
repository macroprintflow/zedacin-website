// The waitlist page: a name to shuffle, a person who appears out of the dark, and one form.
// Nothing is saved in the browser and nothing is sent until "Put me on the list" is pressed.
(() => {
const API = "https://qqyynunyxicsokupdava.supabase.co/rest/v1/rpc/web_join_waitlist", KEY = "sb_publishable_cnxG1HY-8BSa9Htl_I4KpA_TfPK0WU4";
const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

/* Names. The same lists live in the database (private.name_parts); tools/check-names.py compares them. */
const FIRST = ["Plausible Deniability", "Out Of Office", "Dinner Apparently", "Poor Judgement", "Definitely Asleep", "Mutual Trouble", "Off The Record", "Subject To Availability", "Unfinished Business", "False Alarm", "Questionable Timing"];
const PHRASES = "Plausible Deniability|Poor Judgement|Mutual Trouble|Dinner Apparently|Unfinished Business|Off The Record|Questionable Timing|False Alarm|Out Of Office|Subject To Availability|Definitely Asleep|Strictly Speaking|Fashionably Late|Second Opinion|Creative Differences|Conflict Of Interest|Pending Approval|Last Minute Plans|Minor Detail|Good On Paper|Better In Person|Between Meetings|Casual Friday|Lost Luggage|Window Seat|Do Not Disturb|Airplane Mode|Low Battery|Out Of Context|Loosely Based|Fine Print|Wrong Number|Unknown Caller|Missed Call|Voice Note|Long Weekend|Late Checkout|Early Departure|Table For Two|Off Menu|No Cutlery|Plus One|Guest List|Dress Code|After Party|Deleted Scene|Plot Twist|Spoiler Alert|Unreliable Narrator|Margin Of Error|Educated Guess|Rough Estimate|Rounding Error|Statistically Unlikely|Anonymous Tip|Usual Suspect|Alibi Pending|Innocent Bystander|Key Witness|Reasonable Doubt|Case Closed|No Further Questions|Under Review|Work In Progress|Beta Version|Known Issue|Soft Launch|Hard Stop|Open To Suggestions|Open Secret|Inside Joke|Running Late|Nearly There|Five More Minutes|Traffic Probably|Typing Again|Reply All|Do Not Forward|Spam Folder|Saved As Draft|Final Final Version|Other Plans|Prior Commitments|Previous Arrangements|Technical Difficulties|Weather Permitting|Time Permitting|Batteries Not Included|Serving Suggestion|Limited Edition|While Stocks Last|No Refunds|Sold Separately|Mildly Famous|Quietly Confident|Cautiously Optimistic|Suspiciously Calm|Politely Interested|Vaguely Familiar|Slightly Overdressed|Accidentally On Purpose|Highly Unlikely|Fairly Certain|Not Entirely Sure|Technically Free|Briefly Available|Currently Elsewhere|Conveniently Nearby|Unexpected Guest|Surprise Ending|Happy Accident|Bold Move|Lucky Guess|Wild Card|Corner Table|Night Shift|Day Off|Long Story|Short Notice|Short Answer|Silent Partner|Secret Ingredient|Acquired Taste|New Arrival|Local Legend|Minor Celebrity|Small Talk|Straight Face|Poker Face|Double Booked|Rain Check|Warm Welcome|Dress Rehearsal|Front Row|Cheap Seats|Backstage Pass|Guest Appearance|Special Mention|Honourable Mention|Further Reading|To Be Continued|To Be Confirmed|Details To Follow|Terms Apply|Results May Vary|Handle With Care|This Way Up|Mind The Gap|Lost And Found|No Comment|On Second Thought|Third Time Lucky|Any Other Business|Meeting Adjourned|Action Item|Quick Question|Gentle Reminder|Kindly Ignore|As Discussed|Per My Last Email|Noted With Thanks|Sent By Mistake|Browser History|Private Browsing|Incognito Tab|Unread Message|Forgotten Password|Unsaved Changes|Software Update|Factory Settings|Exact Change|Keep The Change|Extra Cheese|No Onions|Second Helping|Midnight Snack|Cold Coffee|Wrong Floor|Emergency Exit|Scenic Route|Wrong Turn|Free Parking|Platform Nine|Delayed Flight|Final Boarding Call|Hand Luggage|Duty Free|Transit Lounge|Middle Seat|Monsoon Excuse|Power Cut".split("|");
const A = "Impeccable Selective Convenient Unfinished Mutual Plausible Strategic Deliberate Accidental Undisclosed Tentative Unofficial Unexpected Reasonable Excellent Creative Temporary Mild Minor Remarkable Confidential Curious Subtle Unlikely Quiet Classified Overdue Borrowed Improvised Unconfirmed Negotiable Casual".split(" ");
const B = "Timing Plans Excuses Advice Opinions Decisions Distraction Detour Exit Coincidence Arrangement Memory Silence Meeting Appointment Alibi Confidence Optimism Restraint Priorities Agenda Theory Explanation Business Delay Enthusiasm Curiosity Negotiation Itinerary Introduction Reservations Mystery Genius Encore".split(" ");
const CITIES = [["Biggest cities", "Bengaluru|Mumbai|Delhi NCR|Hyderabad|Pune|Chennai|Kolkata|Ahmedabad|Goa|Chandigarh"], ["More cities", "Agra|Amritsar|Bhopal|Bhubaneswar|Coimbatore|Dehradun|Gangtok|Guwahati|Gwalior|Hubballi|Imphal|Indore|Jabalpur|Jaipur|Jalandhar|Jammu|Jamshedpur|Jodhpur|Kanpur|Kochi|Kozhikode|Lucknow|Ludhiana|Madurai|Mangaluru|Mysuru|Nagpur|Nashik|Patna|Puducherry|Raipur|Rajkot|Ranchi|Shillong|Shimla|Siliguri|Srinagar|Surat|Thiruvananthapuram|Udaipur|Vadodara|Varanasi|Vijayawada|Visakhapatnam"]];

const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
const seen = new Set(), best = FIRST.slice(1).sort(() => Math.random() - 0.5);
let alias = FIRST[0], tries = 0;
seen.add(alias);
function nextName() {
  tries += 1;
  // The best ones come first, then everything.
  if (best.length && tries % 3 !== 0) { const n = best.pop(); seen.add(n); return n; }
  for (let i = 0; i < 60; i += 1) {
    let n = pickOne(PHRASES);
    if (Math.random() < 0.4) { const a = pickOne(A), b = pickOne(B); if (a.length + b.length > 21) continue; n = a + " " + b; }
    if (!seen.has(n)) { seen.add(n); return n; }
  }
  seen.clear(); return pickOne(PHRASES);
}
/** Two lines, as even as they can be, so the page never jumps. */
function twoLines(name) {
  const w = name.split(" "); let cut = 1, longest = 99;
  for (let i = 1; i < w.length; i += 1) { const m = Math.max(w.slice(0, i).join(" ").length, w.slice(i).join(" ").length); if (m < longest) { longest = m; cut = i; } }
  return [w.slice(0, cut).join(" "), w.slice(cut).join(" ")];
}

/* The person. Each picture smears into place, keeps drifting a little, and leaves the way it came. */
const PEOPLE = [
  { src: "img/p1.webp", x: 0.5, y: 0.56 }, { src: "img/p3.webp", x: 0.55, y: 0.56 }, { src: "img/p2.webp", x: 0.5, y: 0.56 },
  { src: "img/p5.webp", x: 0.52, y: 0.52 }, { src: "img/p4.webp", x: 0.5, y: 0.5 }, { src: "img/p6.webp", x: 0.52, y: 0.56 }, { src: "img/p1.webp", x: 0.5, y: 0.56 },
];
const canvas = $("stage"), hero = $("top"), still = $("still");
const stage = (() => {
  let gl = null;
  try { gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); } catch { gl = null; }
  if (!gl) { canvas.remove(); let n = 0; return { show(i) { still.style.transition = "opacity .5s"; still.style.opacity = 0; const my = ++n; setTimeout(() => { if (my === n) { still.src = PEOPLE[i].src; still.style.opacity = 1; } }, 320); }, drag() {}, back() {}, count: PEOPLE.length }; }
  still.remove();
  const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FS = `precision highp float;
uniform sampler2D a,b;uniform vec4 boxA,boxB;uniform vec2 size,fade;uniform float t,ampA,ampB,inA,inB;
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
  c*=1.-smoothstep(fade.x,fade.y,p.y);
  gl_FragColor=vec4(c+(g-.5)/255.,1.);
}`;
  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, make(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ["a", "b", "boxA", "boxB", "size", "fade", "t", "ampA", "ampB", "inA", "inB"]) U[n] = gl.getUniformLocation(pr, n);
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
    const h = (wide ? 1.22 : 0.95) * H, w = h * 2 / 3, cx = wide ? W * 0.71 : W * 0.5, cy = wide ? H * 0.47 : H * 0.345;
    return [cx - f.x * w, cy - f.y * h, w, h].map((v) => v * dpr);
  }
  function draw(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; clock += dt; pull += (pullTo - pull) * Math.min(1, dt * 12); dim += (dimTo - dim) * Math.min(1, dt * 5);
    const unit = (wide ? 1.7 : 1) * dpr, drift = calm ? 0 : 13 * (0.72 + 0.28 * Math.sin(clock * 0.55));
    const put = (s, at, slot, fIn, amp) => { gl.activeTexture(slot); gl.bindTexture(gl.TEXTURE_2D, s ? s.tex : cur.tex); gl.uniform4fv(U["box" + at], box(PEOPLE[(s || cur).i])); gl.uniform1f(U["in" + at], s ? fIn : 0); gl.uniform1f(U["amp" + at], amp * unit); };
    if (cur) {
      cur.age += dt; const slow = cur.first ? 2.1 : 3.9, rush = calm ? 0 : (cur.first ? 300 : 240) * Math.exp(-cur.age * slow);
      const come = Math.min(1, cur.age / (cur.first ? 1.1 : 0.42));
      if (old) { old.age += dt; if (old.age > 0.34) old = null; }
      put(old, "A", gl.TEXTURE0, old ? 1 - Math.min(1, old.age / 0.34) : 0, old ? (calm ? 0 : -(drift + 300 * Math.pow(old.age / 0.34, 2))) * old.way : 0);
      put(cur, "B", gl.TEXTURE1, come * come * (3 - 2 * come), (drift + rush) * cur.way + pull);
      gl.uniform2f(U.size, canvas.width, canvas.height); gl.uniform1f(U.t, clock);
      gl.uniform2f(U.fade, (wide ? 0.72 : 0.42 - 0.26 * dim) * canvas.height, (wide ? 1.0 : 0.77 - 0.13 * dim) * canvas.height);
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
    async show(i, way = 1) { const my = ++asked, x = await load(i); if (!x || my !== asked) return; old = cur ? { ...cur, age: 0, way } : null; cur = { tex: x, i, age: 0, way, first: !old }; wake(); PEOPLE.forEach((_, k) => { if (k === (i + 1) % PEOPLE.length) load(k); }); },
    drag(px) { pullTo = px; wake(); },
    /** Behind the form the picture steps back, so the words stay easy to read. */
    back(on) { dimTo = on ? 1 : 0; wake(); },
  };
})();

/* Shuffling. */
const nameBox = $("name");
let person = 0;
function writeName(way) {
  const [one, two] = twoLines(alias); nameBox.replaceChildren(...[one, two].map((x) => Object.assign(document.createElement("span"), { textContent: x })));
  if (calm || !nameBox.animate) return;
  [...nameBox.children].forEach((s, k) => s.animate([
    { opacity: 0, transform: `translateX(${way * 34}px)`, letterSpacing: ".05em", textShadow: `${way * 26}px 0 16px rgba(255,61,129,.95), ${way * -20}px 0 16px rgba(109,94,252,.95)`, color: "rgba(255,255,255,.15)" },
    { opacity: 1, transform: "none", letterSpacing: "-.035em", textShadow: "0 0 0 rgba(255,61,129,0), 0 0 0 rgba(109,94,252,0)", color: "#fff" }],
    { duration: 620, delay: 70 + k * 60, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
}
function shuffle(way = 1) { alias = nextName(); person = (person + 1) % (stage.count - 1); writeName(way); stage.show(person, way); }
$("shuffle").addEventListener("click", () => shuffle(1));
nameBox.addEventListener("click", () => shuffle(1)); nameBox.style.pointerEvents = "auto";
let from = null;
if (canvas.isConnected) {
  canvas.addEventListener("pointerdown", (e) => { from = { x: e.clientX, at: performance.now() }; });
  addEventListener("pointermove", (e) => { if (from) stage.drag((e.clientX - from.x) * 1.1); else if (e.pointerType === "mouse" && !calm) stage.drag((e.clientX / innerWidth - 0.5) * 46); });
  const end = (e) => { if (!from) return; const dx = e.clientX - from.x; from = null; stage.drag(0); if (e.type === "pointerup" && !$("pick").hidden && (Math.abs(dx) > 56 || Math.abs(dx) < 6)) shuffle(dx < 0 ? -1 : 1); };
  addEventListener("pointerup", end); addEventListener("pointercancel", end);
}

/* Age and city. */
const age = $("age"), city = $("city"), town = $("town");
for (let n = 18; n <= 75; n += 1) age.add(new Option(String(n), String(n), n === 27, n === 27));
city.replaceChildren(...CITIES.map(([label, list]) => { const g = document.createElement("optgroup"); g.label = label; list.split("|").forEach((c) => g.append(new Option(c, c))); return g; }), new Option("Another city", "other"));
const where = () => (city.value === "other" ? town.value.trim().replace(/\s+/g, " ") : city.value);
const wanted = (new URLSearchParams(location.search).get("city") || "").toLowerCase();
for (const o of city.options) if (wanted && o.value.toLowerCase() === wanted) o.selected = true;
function cityChanged() {
  $("townBox").hidden = city.value !== "other";
  $("next").textContent = city.value === "other" ? "Join your city's waitlist" : where().length > 11 ? `Join the ${where()} list` : `Join the ${where()} waitlist`;
}
city.addEventListener("change", () => { cityChanged(); if (city.value === "other") town.focus(); });
cityChanged();

/* The form. */
const show = (id) => { for (const x of ["pick", "join", "done"]) { const el = $(x); el.hidden = x !== id; el.classList.toggle("in", x === id); } stage.back(id === "join"); };
const PROBLEM = {
  under_18: "Casso is for people who are 18 or older.", invalid_email: "That email doesn't look right.", invalid_city: "Please write your city in English letters.",
  invalid_name: "That name has expired. Go back and shuffle once more.", rate_limited: "Too many sign-ups from this connection. Please try again in an hour.",
};
function problem(text, field) { const e = $("err"); e.textContent = text; e.hidden = !text; for (const f of [$("email")]) f.removeAttribute("aria-invalid"); if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); } }
$("next").addEventListener("click", () => {
  if (city.value === "other" && !/^[A-Za-z][A-Za-z .'-]{1,39}$/.test(where())) { town.setAttribute("aria-invalid", "true"); town.focus(); return; }
  town.removeAttribute("aria-invalid"); problem("");
  $("joinTitle").textContent = `${alias}, ${age.value}`; $("noteCity").textContent = where(); show("join"); $("joinTitle").focus({ preventScroll: true });
});
$("back").addEventListener("click", () => { show("pick"); $("next").focus({ preventScroll: true }); });
$("email").addEventListener("input", () => problem(""));
$("join").addEventListener("change", () => problem(""));
$("join").addEventListener("submit", async (e) => {
  e.preventDefault();
  const gender = new FormData($("join")).get("gender"), email = $("email").value.trim();
  if (!gender) return problem("Pick one: woman, man or non-binary.");
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) return problem(PROBLEM.invalid_email, $("email"));
  const b = $("send"); b.disabled = true; b.textContent = "One moment"; problem("");
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
  try {
    const r = await fetch(API, { method: "POST", signal: stop.signal, headers: { apikey: KEY, "content-type": "application/json" },
      body: JSON.stringify({ p_name: alias, p_city: where(), p_age: Number(age.value), p_gender: gender, p_email: email, p_source: new URLSearchParams(location.search).get("s") || null, p_trap: $("trap").value || null }) });
    if (!r.ok) { const m = (await r.json().catch(() => ({}))).message; problem(PROBLEM[m] || "That didn't go through. Please try again.", m === "invalid_email" ? $("email") : null); return; }
    $("doneTitle").textContent = `${alias} is on the ${where()} list.`; show("done"); $("doneTitle").focus({ preventScroll: true }); $("email").value = ""; stage.show(stage.count - 1, 1);
  } catch { problem("That didn't go through. Check your connection and try again."); } finally { clearTimeout(timer); b.disabled = false; b.textContent = "Put me on the list"; }
});
$("share").addEventListener("click", async () => {
  const link = "https://zedacin.com/casso.html?s=friend";
  if (navigator.share) { try { await navigator.share({ title: "Casso", text: "What should we call you?", url: link }); } catch { /* closed without sharing */ } return; }
  try { await navigator.clipboard.writeText(link); $("shareNote").textContent = "Link copied. It opens the page, not your name."; } catch { $("shareNote").textContent = link; }
});

/* The chat further down starts when it comes on screen. */
const talk = $("talk");
if ("IntersectionObserver" in window) { const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { talk.classList.add("on"); o.disconnect(); } }, { threshold: 0.35 }); o.observe(talk); } else talk.classList.add("on");

stage.show(0, 1); writeName(1);
})();
