/* Hibiscus — application shell (sidebar + topbar + ⌘K overlay), injected per page.
   Usage: <body data-page="contacts" data-crumbs="OBJECTS / CONTACTS"> …
          <script src="shell.js"></script><script src="app.js"></script> */

(function () {
  const page = document.body.dataset.page || "";
  const crumbs = document.body.dataset.crumbs || "";

  const icon = {
    inbox: '<path d="M4 13h4l2 3h4l2-3h4"/><path d="M4 13V6h16v7"/><path d="M4 13v5h16v-5"/>',
    today: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9h16M8 3v4m8-4v4"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9h16M8 3v4m8-4v4M8 13h2m2 0h2"/>',
    contacts: '<circle cx="12" cy="8" r="3.5"/><path d="M5 19c0-3 3-5 7-5s7 2 7 5"/>',
    deals: '<rect x="4" y="5" width="4" height="14" rx="1"/><rect x="10" y="5" width="4" height="9" rx="1"/><rect x="16" y="5" width="4" height="11" rx="1"/>',
    tasks: '<path d="m6 12 3 3 8-8"/><path d="M4 19h16"/>',
    comms: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
    reports: '<path d="M5 19V5m0 14h14"/><path d="m8 14 3-4 3 2 4-6"/>',
    automations: '<circle cx="12" cy="12" r="3"/><path d="M12 4v2m0 12v2m8-8h-2M6 12H4m13-6-1.5 1.5m-7 7L7 16m10 1-1.5-1.5m-7-7L7 7"/>',
    settings: '<circle cx="12" cy="12" r="2.5"/><path d="M12 5V3m0 18v-2m7-7h2M3 12h2m11.3-5.3L18 5m-12 12 1.7-1.7M18 19l-1.7-1.7M6 5l1.7 1.7"/>',
    members: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.5-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.8 0 5 1.8 5 4.5"/>',
    plug: '<path d="M9 7V3m6 4V3M7 7h10v5a5 5 0 0 1-10 0z"/><path d="M12 17v4"/>',
  };
  const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icon[n]}</svg>`;

  const item = (id, href, name, ic, count) =>
    `<a class="nav-item ${page === id ? "active" : ""}" href="${href}">${svg(ic)}${name}${count ? `<span class="count">${count}</span>` : ""}</a>`;

  const sidebar = `
  <aside class="sidebar">
    <div class="workspace">
      <span class="avatar deep">SV</span>
      <div><strong>Svaram Workspace</strong><span>hibiscus.svaram.in</span></div>
    </div>
    <nav class="nav-group">
      <div class="nav-label">Work</div>
      ${item("inbox", "inbox.html", "Inbox", "inbox", "12")}
      ${item("today", "tasks.html", "Today", "today", "5")}
      ${item("calendar", "#", "Calendar", "calendar")}
    </nav>
    <nav class="nav-group">
      <div class="nav-label">Objects</div>
      ${item("contacts", "app.html", "Contacts", "contacts")}
      ${item("deals", "deals.html", "Deals", "deals")}
      ${item("tasks", "tasks.html", "Tasks", "tasks")}
      ${item("comms", "inbox.html", "Communications", "comms")}
    </nav>
    <nav class="nav-group">
      <div class="nav-label">Insights</div>
      ${item("reports", "reports.html", "Reports", "reports")}
      ${item("automations", "automations.html", "Automations", "automations")}
    </nav>
    <nav class="nav-group">
      <div class="nav-label">Settings</div>
      ${item("settings", "settings.html", "Workspace", "settings")}
      ${item("members", "settings.html", "Members", "members")}
      ${item("integrations", "settings.html", "Integrations", "plug")}
    </nav>
    <div class="sidebar-foot">
      <span class="avatar">SP</span>
      <span style="font-size:13px">S. Patel</span>
      <span class="hint" data-cmdk><kbd>⌘K</kbd></span>
    </div>
  </aside>`;

  const topbar = `
  <div class="topbar">
    <div class="search-pill" data-cmdk>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      Search anything…
      <kbd>⌘K</kbd>
    </div>
    <div class="breadcrumbs">${crumbs}</div>
    <div class="topbar-right">
      <button class="icon-btn" title="Notifications"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 19a2 2 0 0 0 4 0"/></svg></button>
      <button class="icon-btn" title="Help — press ?">?</button>
      <span class="avatar">SP</span>
    </div>
  </div>`;

  const cmdk = `
  <div class="overlay" id="cmdk-overlay">
    <div class="cmdk">
      <input placeholder="Type a command or search…">
      <div class="cmdk-group">
        <div class="cmdk-label">Go to</div>
        <div class="cmdk-item sel" onclick="location.href='app.html'">Contacts <span class="hint">G C · ⏎ open</span></div>
        <div class="cmdk-item" onclick="location.href='deals.html'">Deals <span class="hint">G D · ⏎ open</span></div>
        <div class="cmdk-item" onclick="location.href='inbox.html'">Inbox <span class="hint">G I · ⏎ open</span></div>
        <div class="cmdk-item" onclick="location.href='reports.html'">Reports <span class="hint">⏎ open · ⌘⏎ new tab</span></div>
      </div>
      <div class="cmdk-group">
        <div class="cmdk-label">Create</div>
        <div class="cmdk-item">New contact <span class="hint">N</span></div>
        <div class="cmdk-item">New deal <span class="hint">N</span></div>
        <div class="cmdk-item">New task <span class="hint">N</span></div>
      </div>
      <div class="cmdk-foot"><span>↑↓ navigate</span><span>⏎ select</span><span>esc close</span></div>
    </div>
  </div>`;

  // Wrap existing page content: <body><main class="content">…</main></body>
  const content = document.getElementById("page");
  const app = document.createElement("div");
  app.className = "app";
  app.innerHTML = sidebar + `<div class="main">${topbar}</div>`;
  document.body.prepend(app);
  app.querySelector(".main").appendChild(content);
  content.classList.add("content");
  document.body.insertAdjacentHTML("beforeend", cmdk);
})();
