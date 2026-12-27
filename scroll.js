(() => {
  if (!window.gsap) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const make = (tag, cls, parent) => {
    const n = document.createElement(tag); n.className = cls; parent.append(n); return n;
  };
  const page = document.getElementById("page");

  if (page && window.ScrollTrigger) {
    // Project pages: progress bar and reveal-on-scroll.
    gsap.registerPlugin(ScrollTrigger);
    const bar = document.createElement("div");
    bar.className = "progress";
    page.prepend(bar);
    page.querySelectorAll("h2").forEach(h => {
      const shot = document.createElement("div");
      shot.className = "shot";
      h.nextElementSibling.after(shot);
    });
    gsap.fromTo(bar, {scaleX: 0}, {scaleX: 1, ease: "none",
      scrollTrigger: {scroller: page, start: 0, end: "max", scrub: .3}});
    if (still) return;
    page.querySelectorAll("h2, h2 + p").forEach(n => gsap.from(n, {y: 30, opacity: 0, duration: .6,
      scrollTrigger: {scroller: page, trigger: n, start: "top 92%"}}));
    page.querySelectorAll(".shot").forEach(n => gsap.fromTo(n, {scale: .9, opacity: .3}, {scale: 1, opacity: 1, ease: "none",
      scrollTrigger: {scroller: page, trigger: n, start: "top bottom", end: "top 55%", scrub: true}}));
    return;
  }

  const hero = document.getElementById("hero");
  if (!hero) return;
  // Home: these screens don't scroll natively, so plain GSAP follows the current cover.
  const hint = make("div", "hint", hero);
  hint.textContent = "See my work →";
  hint.onclick = () => move(1);
  if (!still) gsap.to(hint, {x: 8, duration: .8, repeat: -1, yoyo: true, ease: "sine.inOut"});
  const ruler = make("div", "ruler", document.getElementById("work"));
  const ticks = Array.from({length: (albums.length - 1) * 4 + 1}, () => make("i", "", ruler));
  const update = () => ticks.forEach((t, i) => t.classList.toggle("on", i === current * 4));
  const original = go;
  go = n => { original(n); update(); };
  update();
})();
