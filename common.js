const clock = document.getElementById("clock"), place = document.getElementById("place");
function tick() { clock.textContent = new Date().toLocaleTimeString([], {hour: "numeric", minute: "2-digit"}); }
tick(); setInterval(tick, 1000);
place.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone?.split("/").pop().replace(/_/g, " ") || "";
const sky = code => code === 0 ? "Clear" : code <= 3 ? "Cloudy" : code <= 48 ? "Fog" : code <= 67 ? "Rain" : code <= 77 ? "Snow" : code <= 82 ? "Showers" : code <= 86 ? "Snow" : "Storm";
fetch("https://get.geojs.io/v1/ip/geo.json").then(r => r.json()).then(async d => {
  const t = [d.city, d.country_code].filter(Boolean).join(", ");
  if (t) place.textContent = t;
  if (!d.latitude || !d.longitude) return;
  const unit = d.country_code === "US" ? "fahrenheit" : "celsius";
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${d.latitude}&longitude=${d.longitude}&current=temperature_2m,weather_code&temperature_unit=${unit}`);
  if (!r.ok) return;
  const w = (await r.json()).current;
  place.textContent += ` • ${Math.round(w.temperature_2m)}°${unit === "celsius" ? "C" : "F"} ${sky(w.weather_code)}`;
}).catch(() => {});
