/* Hibiscus — shared application behavior: command menu, shortcuts, density, tabs */

// ── Command menu (⌘K) ────────────────────────────────────────
const overlay = document.getElementById("cmdk-overlay");

function openCmdk() {
  if (!overlay) return;
  overlay.classList.add("open");
  overlay.querySelector("input")?.focus();
}
function closeCmdk() { overlay?.classList.remove("open"); }

overlay?.addEventListener("click", (e) => { if (e.target === overlay) closeCmdk(); });

// ── Keyboard shortcuts ───────────────────────────────────────
let pendingG = false;

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    overlay?.classList.contains("open") ? closeCmdk() : openCmdk();
    return;
  }
  if (e.key === "Escape") { closeCmdk(); return; }
  if (e.target.matches("input, textarea, select")) return;

  if (pendingG) {
    pendingG = false;
    const routes = { c: "app.html", d: "deals.html", i: "inbox.html", t: "tasks.html", r: "reports.html" };
    if (routes[e.key.toLowerCase()]) location.href = routes[e.key.toLowerCase()];
    return;
  }
  switch (e.key.toLowerCase()) {
    case "g": pendingG = true; setTimeout(() => (pendingG = false), 1200); break;
    case "/": e.preventDefault(); document.querySelector(".filter-bar .input")?.focus(); break;
    case "n": toast("New record — context-aware create (mockup)"); break;
    case "?": toast("⌘K menu · G+C contacts · G+D deals · N new · / filter"); break;
  }
});

document.querySelectorAll("[data-cmdk]").forEach((el) => el.addEventListener("click", openCmdk));

// ── Density toggle ───────────────────────────────────────────
document.querySelectorAll(".density-toggle button").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
    btn.classList.add("on");
    const table = document.querySelector("table.editorial");
    table?.classList.toggle("compact", btn.dataset.density === "compact");
  });
});

// ── Tabs (visual only) ───────────────────────────────────────
document.querySelectorAll(".tabs a").forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    tab.closest(".tabs").querySelectorAll("a").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const panes = document.querySelectorAll("[data-pane]");
    panes.forEach((p) => (p.style.display = p.dataset.pane === tab.dataset.tab ? "" : "none"));
  });
});

// ── Toast ────────────────────────────────────────────────────
function toast(msg) {
  document.querySelector(".toast")?.remove();
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
