// Opening screen: your name on the home page, the project name and year on project pages.
(() => {
  const NAME = "Your Name";
  const intro = document.getElementById("intro");
  const project = projects.find(p => p.id === Number(intro.dataset.id));
  if (project) {
    document.title = document.querySelector("#page h1").textContent = project.title;
    document.getElementById("summary").textContent = `${project.year} • ${project.description}`;
  } else if (location.hash) return intro.remove();
  const hue = Math.floor(Math.random() * 360);
  intro.style.setProperty("--back", `hsl(${hue} 90% 58%)`);
  intro.style.setProperty("--type", `hsl(${hue} 100% 19%)`);
  const words = project ? [...project.title.split(" "), project.year] : [...NAME.split(" "), "©’26"];
  const speed = project ? .18 : .45;
  const rows = intro.querySelector(".rows");
  for (let r = 0; r < 14; r++) {
    const row = document.createElement("p");
    words.forEach((word, i) => {
      const s = document.createElement("span");
      s.textContent = word; s.style.animationDelay = `${i * speed + r * .04}s`;
      row.append(s);
    });
    rows.append(row);
  }
  const fit = () => {
    rows.style.fontSize = "100px";
    const width = [...rows.firstChild.children].reduce((sum, s) => sum + s.offsetWidth, 25 * (words.length - 1));
    rows.style.fontSize = `${100 * (innerWidth - 24) / width}px`;
  };
  fit(); document.fonts?.ready.then(fit);
  const done = () => { intro.classList.add("gone"); setTimeout(() => intro.remove(), 800); };
  intro.onclick = done;
  addEventListener("keydown", e => { if (e.key !== "Tab") { e.preventDefault(); done(); } }, {once: true});
  setTimeout(done, project ? 1800 : 4000);
})();
