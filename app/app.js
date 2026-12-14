// Ask nginx which container (pod) answered this request.
async function loadPodName() {
  const el = document.getElementById("pod");
  try {
    const res = await fetch("/api/whoami", { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const name = (await res.text()).trim();
    el.textContent = name || "unknown";
  } catch (err) {
    el.textContent = "not available (is nginx.conf loaded?)";
  }
}

// Tiny click counter, kept in the browser only.
const countEl = document.getElementById("count");
let clicks = Number(localStorage.getItem("clicks") || 0);
countEl.textContent = clicks;

document.getElementById("click").addEventListener("click", () => {
  clicks += 1;
  localStorage.setItem("clicks", String(clicks));
  countEl.textContent = clicks;
});

// Live clock so you can see the page is really running.
const clockEl = document.getElementById("clock");
function tick() {
  clockEl.textContent = new Date().toLocaleString();
}
tick();
setInterval(tick, 1000);

loadPodName();
