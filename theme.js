// Light and dark mode, shared by every page.
(() => {
  const root = document.documentElement;
  let mode;
  try { mode = localStorage.getItem("mode"); } catch {}
  root.dataset.mode = mode || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("button");
    b.id = "mode"; b.setAttribute("role", "switch"); b.setAttribute("aria-label", "Dark mode");
    const sync = () => b.setAttribute("aria-checked", root.dataset.mode === "dark");
    b.onclick = () => {
      root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
      try { localStorage.setItem("mode", root.dataset.mode); } catch {}
      sync();
    };
    sync();
    document.getElementById("status").append(b);
  });
})();
