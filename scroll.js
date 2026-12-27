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

})();
