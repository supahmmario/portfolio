// Inverting circle cursor . Only for a mouse or trackpad.
(() => {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const dot = document.createElement("div");
  dot.id = "cursor"; dot.hidden = true; dot.setAttribute("aria-hidden", "true");
  document.body.append(dot);
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    document.documentElement.classList.add("has-cursor");
    dot.hidden = false;
    dot.style.translate = `${e.clientX}px ${e.clientY}px`;
    dot.classList.toggle("over", !!e.target.closest?.("a, button, .name, #rain span, #intro"));
  });
  document.documentElement.addEventListener("pointerleave", () => dot.hidden = true);
})();
