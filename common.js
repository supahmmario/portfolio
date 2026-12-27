const clock = document.getElementById("clock"), place = document.getElementById("place");
// Seconds are wrapped so they can be greyed out.
const format = new Intl.DateTimeFormat([], {hour: "numeric", minute: "2-digit", second: "2-digit"});
function tick() {
  const parts = format.formatToParts(new Date());
  clock.replaceChildren(...parts.map((p, i) => {
    const sec = p.type === "second" || parts[i + 1]?.type === "second";
    const el = document.createElement("span");
    el.textContent = p.value;
    if (sec) el.className = "sec";
    return el;
  }));
}
tick(); setInterval(tick, 250);
place.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone?.split("/").pop().replace(/_/g, " ") || "";
fetch("https://get.geojs.io/v1/ip/geo.json").then(r => r.json()).then(d => {
  const t = [d.city, d.country_code].filter(Boolean).join(", "); if (t) place.textContent = t;
}).catch(() => {});
