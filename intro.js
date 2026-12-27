// Opening screen. Change the name here.
(() => {
  const NAME = "Your Name";
  const intro = document.getElementById("intro");
  if (location.hash) return intro.remove();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rows = intro.querySelector(".rows");
  for (let i = 0; i < 18; i++) {
    rows.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 1000 135" style="--i:${i}"><text x="8" y="112" textLength="984" lengthAdjust="spacingAndGlyphs"></text></svg>`);
    rows.lastChild.firstChild.textContent = `${NAME} ©’26`;
  }
  const done = () => {
    intro.classList.add("gone");
    setTimeout(() => intro.remove(), 800);
  };
  intro.onclick = done;
  setTimeout(done, still ? 700 : 2000);
})();
