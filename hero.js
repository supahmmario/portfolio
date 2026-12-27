// Skills that rain onto the intro. Edit this list; phones show the first 12.
(() => {
  const skills = ["UI design", "UX research", "Data analysis", "Advertising", "Prototyping", "Wireframing", "Data viz", "Brand strategy", "Design systems", "SQL", "A/B testing", "Copywriting", "Usability testing", "Campaigns", "Dashboards", "Analytics"];
  const colours = ["#ffcd00", "#ff8a4c", "#d9fa9c", "#fbcfe8", "#a5d8ff", "#62d9a2", "#d8c4fb"];
  const hero = document.getElementById("hero"), screenEl = document.getElementById("screen");
  const box = document.createElement("div");
  box.id = "rain"; hero.append(box);
  const moving = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pills = [];
  const at = (x, y, turn) => `translate(${x}px, ${y}px) rotate(${turn}deg)`;
  const place = p => p.el.style.transform = at(p.x, p.y, p.turn);
  // Drag a pill anywhere in the intro; let go and it falls onto whatever is below it.
  function draggable(p) {
    let grab = null;
    p.el.onpointerdown = e => {
      e.stopPropagation(); e.preventDefault();
      p.el.setPointerCapture(e.pointerId);
      const now = p.el.getBoundingClientRect(), area = box.getBoundingClientRect();
      p.x = now.left + now.width / 2 - area.left - p.el.offsetWidth / 2;
      p.y = now.top + now.height / 2 - area.top - p.el.offsetHeight / 2;
      p.el.getAnimations().forEach(a => a.cancel());
      grab = {x: e.clientX - p.x, y: e.clientY - p.y};
      p.el.classList.add("held"); place(p);
    };
    p.el.onpointermove = e => {
      if (!grab) return;
      p.x = Math.max(0, Math.min(hero.clientWidth - p.el.offsetWidth, e.clientX - grab.x));
      p.y = Math.max(0, Math.min(hero.clientHeight - p.el.offsetHeight, e.clientY - grab.y));
      place(p);
    };
    p.el.onpointerup = p.el.onpointercancel = () => {
      if (!grab) return;
      grab = null; p.el.classList.remove("held");
      const w = p.el.offsetWidth, h = p.el.offsetHeight;
      const under = pills.filter(q => q !== p && p.x < q.x + q.el.offsetWidth && p.x + w > q.x && q.y >= p.y + h / 2);
      const from = p.y;
      p.y = Math.min(hero.clientHeight, ...under.map(q => q.y)) - h;
      p.turn = Math.random() * 16 - 8;
      place(p);
      if (moving()) p.el.animate([{transform: at(p.x, from, 0)}, {transform: at(p.x, p.y, p.turn)}], {duration: 450, easing: "cubic-bezier(.5,0,1,1)"});
    };
  }
  function rain(animate) {
    const small = innerWidth < 600, placed = [];
    pills = [];
    const W = hero.clientWidth, H = hero.clientHeight;
    box.replaceChildren(...skills.slice(0, small ? 12 : skills.length).map((text, i) => {
      const s = document.createElement("span");
      s.textContent = text; s.style.background = colours[i % colours.length];
      return s;
    }));
    [...box.children].forEach((pill, i) => {
      const w = pill.offsetWidth, h = pill.offsetHeight;
      // Try a few spots and keep the one that lands lowest on the pile.
      let best = {x: 0, y: -Infinity};
      for (let t = 0; t < 12; t++) {
        const x = Math.random() * Math.max(0, W - w);
        const y = Math.min(H, ...placed.filter(p => x < p.x + p.w && x + w > p.x).map(p => p.y)) - h;
        if (y > best.y) best = {x, y};
      }
      placed.push({...best, w});
      const turn = Math.random() * 8 - 4;
      const item = {el: pill, x: best.x, y: best.y, turn};
      pills.push(item); draggable(item); place(item);
      const spin = Math.random() < .5 ? -50 : 50;
      if (animate) pill.animate([
        {transform: at(best.x, -h * 2, spin), easing: "cubic-bezier(.5,0,1,1)"},
        {transform: at(best.x, best.y, spin / 3), offset: .72, easing: "ease-out"},
        {transform: at(best.x, best.y, turn)}
      ], {duration: 1100, delay: i * 120, fill: "backwards"});
    });
  }
  let wasHero = false;
  function check() {
    const now = screenEl.classList.contains("at-hero") && !document.getElementById("intro");
    if (now && !wasHero) rain(moving());
    wasHero = now;
  }
  new MutationObserver(check).observe(screenEl, {attributes: true, attributeFilter: ["class"]});
  new MutationObserver(check).observe(document.body, {childList: true});
  addEventListener("resize", () => wasHero && rain(false));
  (document.fonts?.ready || Promise.resolve()).then(check);
})();
