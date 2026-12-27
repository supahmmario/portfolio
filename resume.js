// Resume button and receipt. Replace resume.pdf with your own, and edit the receipt text here.
(() => {
  const RECEIPT = {
    name: "YOUR NAME", role: "Designer and data person",
    sections: {
      "EXPERIENCE": [["Company one", "2024-26"], ["Company two", "2022-24"], ["Company three", "2020-22"]],
      "SKILLS": [["UI/UX design", "x1"], ["Advertising", "x1"], ["Data analysis", "x1"]],
      "EDUCATION": [["Your school", "2020"]]
    },
    email: "you@example.com"
  };
  const W = 32, rule = "-".repeat(W);
  const centre = t => " ".repeat(Math.max(0, (W - t.length) >> 1)) + t;
  const row = (l, r) => l.slice(0, W - r.length - 1).padEnd(W - r.length) + r;
  const lines = [centre(RECEIPT.name), centre(RECEIPT.role), centre(new Date().toLocaleDateString()), rule,
    ...Object.entries(RECEIPT.sections).flatMap(([title, rows]) => [title, ...rows.map(r => row(...r)), rule]),
    row("TOTAL", "HIRE ME"), rule, centre(RECEIPT.email), centre("THANK YOU FOR VISITING")];

  // Every other page only needs the link in the top bar.
  const icon = '<svg class="doc" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6zM15 2v5h5M9 12h8M9 16h8"/></svg>';
  const sheet = document.getElementById("sheet");
  if (!sheet) {
    const link = document.createElement("a");
    link.className = "chip"; link.href = "resume.html"; link.innerHTML = `${icon}Resume`;
    document.getElementById("status").prepend(link);
    return;
  }
  const add = (tag, text, parent = sheet) => {
    const el = document.createElement(tag); el.textContent = text; parent.append(el); return el;
  };
  add("h1", RECEIPT.name).insertAdjacentHTML("afterbegin", icon); add("p", `${RECEIPT.role} • ${RECEIPT.email}`);
  add("h2", "PROFILE");
  add("p", "A short paragraph about who you are, what you do and the work you want next.");
  Object.entries(RECEIPT.sections).forEach(([title, rows]) => {
    add("h2", title);
    rows.forEach(([left, right]) => {
      const line = add("div", ""); line.className = "row";
      add("b", left, line); add("span", right === "x1" ? "" : right, line);
      if (title === "EXPERIENCE") add("p", "Your role, what you did and the result you got.");
    });
  });
  const open = document.getElementById("print");
  const me = new Image();
  me.onload = () => document.getElementById("photo").style.backgroundImage = `url("${me.src}")`;
  me.src = "covers/me.jpg";
  const box = document.createElement("div");
  box.id = "receipt"; box.hidden = true;
  box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Resume receipt");
  box.innerHTML = `<div class="actions"><button class="chip save">Save receipt</button><button class="chip close">Close</button></div><pre></pre>`;
  box.querySelector("pre").textContent = lines.join("\n");
  document.body.append(box);
  const close = () => { box.hidden = true; open.focus(); };
  open.onclick = () => { box.hidden = false; box.scrollTop = 0; box.querySelector(".close").focus(); };
  box.querySelector(".close").onclick = close;
  box.onclick = e => e.target === box && close();
  box.querySelector(".save").onclick = () => {
    const c = document.createElement("canvas");
    c.width = 720; c.height = lines.length * 34 + 200;
    const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#111"; g.font = "32px monospace";
    lines.forEach((l, i) => g.fillText(l, (720 - g.measureText("-".repeat(W)).width) / 2, 60 + i * 34));
    for (let x = 160, i = 0; x < 560; i++) { const w = 2 + (i * 7) % 5 * 2; g.fillRect(x, c.height - 110, w, 72); x += w + 6; }
    const a = document.createElement("a");
    a.download = "resume-receipt.png"; a.href = c.toDataURL(); a.click();
  };
  // Keep scrolling and keys inside the receipt while it is open.
  ["wheel", "pointerdown", "keydown"].forEach(type => box.addEventListener(type, e => {
    e.stopPropagation();
    if (e.key === "Escape") close();
  }));
})();
