const albums = projects.filter(p => p.show);
const $ = id => document.getElementById(id);
const screenEl = $("screen"), flow = $("flow"), backdrop = $("backdrop"), dots = $("dots");
let armed = false, current = 0, atHero = true, lock = 0, dragged = false;

const items = albums.map((a, i) => {
  const cover = document.createElement("button"), glow = document.createElement("div"), dot = document.createElement("i");
  cover.className = "cover";
  cover.onfocus = () => { if (cover.matches(":focus-visible")) go(i); }; cover.setAttribute("aria-label", a.title);
  cover.style.setProperty("--h", (i * 67 + 20) % 360);
  glow.style.setProperty("--h", (i * 67 + 20) % 360);
  cover.onclick = () => { if (!dragged) i === current ? location.href = `project-${a.id}.html` : go(i); };
  const src = a.image || `covers/${a.id}.jpg`, img = new Image();
  img.onload = () => [cover, glow].forEach(el => el.style.backgroundImage = `url("${src}")`);
  img.src = src;
  flow.append(cover); backdrop.append(glow); dots.append(dot);
  return {cover, glow, dot};
});

function go(n) {
  current = Math.max(0, Math.min(albums.length - 1, n));
  items.forEach(({cover, glow, dot}, i) => {
    const d = i - current, s = Math.sign(d);
    const x = d ? s * (24 + (Math.abs(d) - 1) * 8) : 0;
    cover.style.transform = `translate3d(calc(var(--size) * ${x / 29}),0,calc(var(--size) * ${d ? -0.4 : 0.12})) rotateY(${-s * 60}deg)`;
    cover.style.zIndex = 100 - Math.abs(d);
    cover.tabIndex = d ? -1 : 0;
    glow.classList.toggle("on", !d); dot.classList.toggle("on", !d);
  });
  if (current !== shown) details(albums[shown = current]);
}
// Name, year and description slide in from the left, one after another.
let shown = -1;
function details(a) {
  [a.title, `${a.year} • ${a.description}`].forEach((text, i) => {
    const line = $("info").children[i];
    line.textContent = text;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      line.animate([{opacity: 0, translate: "-60px"}, {opacity: 1, translate: "0px"}], {duration: 500, delay: i * 80, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards"});
  });
}
function showHero(on) {
  atHero = on;
  if (!on) { armed = false; shown = -1; go(current); }
  screenEl.classList.toggle("at-hero", on);
  $("hero").inert = !on;
  $("work").inert = on;
  if (on) history.replaceState(null, "", location.pathname);
}
function bump(step) {
  if (flow.getAnimations().some(a => a.id === "bump")) return;
  flow.animate([{translate: "0px"}, {translate: `${-step * 28}px`, offset: .3}, {translate: "0px"}], {duration: 450, easing: "ease-out", id: "bump"});
}
// One detent: a single step, with a tiny buzz on phones that support it.
function detent(step) {
  if (atHero) { if (step > 0) showHero(false); return; }
  if (step < 0 && current === 0) return;
  if (step > 0 && current === albums.length - 1) return bump(step);
  go(current + step);
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(8);
}
const give = px => flow.style.translate = `${px}px`;

addEventListener("keydown", e => {
  if ($("intro") || e.ctrlKey || e.metaKey || e.altKey) return;
  const onCover = document.activeElement.classList.contains("cover");
  if (e.key === "End" && !atHero) { e.preventDefault(); go(albums.length - 1); }
  if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a, button:not(.cover)")) {
    e.preventDefault();
    atHero ? showHero(false) : location.href = `project-${albums[current].id}.html`;
  }
  if (e.key === "Escape" || e.key === "Home") { e.preventDefault(); showHero(true); }
  if ((e.key === "ArrowLeft" || e.key === "ArrowUp") && !atHero && current === 0 && !e.repeat) return showHero(true);
  const step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
  if (step) {
    e.preventDefault(); detent(step);
    if (onCover && !atHero) items[current].cover.focus({preventScroll: true});
  }
});

let pull = 0, rest;
addEventListener("wheel", e => {
  e.preventDefault();
  if ($("intro") || Date.now() < lock) return;
  const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
  pull += (vertical ? e.deltaY : e.deltaX) * (e.deltaMode ? 40 : 1);
  clearTimeout(rest);
  rest = setTimeout(() => { pull = 0; give(0); armed = current === 0; }, 220);
  const leaving = !atHero && current === 0 && pull < 0;
  if (Math.abs(pull) < (leaving ? 320 : 70)) return give(-pull * (leaving ? .15 : .25));
  const was = atHero;
  if (leaving) { if (armed) showHero(true); else return give(40); }
  else detent(Math.sign(pull));
  pull = 0; give(0);
  lock = Date.now() + (was !== atHero ? 600 : 240);
}, {passive: false});

let start = null;
addEventListener("pointerdown", e => { dragged = false; start = {x: e.clientX, y: e.clientY, first: current === 0}; });
addEventListener("pointermove", e => {
  if (!start) return;
  const dx = start.x - e.clientX, dy = start.y - e.clientY, side = Math.abs(dx) > Math.abs(dy);
  const d = side ? dx : dy;
  const leaving = !atHero && current === 0 && d < 0;
  if (Math.abs(d) > 10) dragged = true;
  if (Math.abs(d) < (leaving ? 170 : 55)) return !atHero && side ? give(-dx * (leaving ? .25 : .4)) : undefined;
  if (leaving) { if (start.first) showHero(true); start = null; }
  else {
    detent(Math.sign(d));
    start = atHero || !side ? null : {x: e.clientX, y: e.clientY, first: false};
  }
  give(0);
});
["pointerup", "pointercancel"].forEach(t => addEventListener(t, () => { start = null; give(0); }));

go(albums.findIndex(a => a.id === Number(location.hash.slice(1))));
showHero(!location.hash);
