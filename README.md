# Hibiscus — CRM Design

Hi-fi HTML mockups for the Hibiscus CRM frontend redesign. The workshop, not the
showroom: a dense, keyboard-driven, editorial CRM in the tradition of Odoo —
warm without being soft, confident without being cold.

**No build step.** Every page is plain HTML/CSS/vanilla JS. Open `index.html`
in a browser, or serve the folder with any static server.

## Pages

| File | Screen |
|---|---|
| `index.html` | Landing page — hero, proof strip, six modules, featured contact view, pricing, final call |
| `login.html` | Sign in / sign up (split brand pane) |
| `app.html` | Application shell + Contacts table (comfortable/compact density toggle, filter chips) |
| `contact.html` | Contact detail — identity card + six tabs (timeline, deals, tasks, notes, files, custom) |
| `deals.html` | Deals kanban — five stages with weighted values |
| `inbox.html` | Communications inbox — unified email / WhatsApp / call log |
| `tasks.html` | Task list — overdue/today/week groups, dependencies, recurrence |
| `reports.html` | An editorial report (document, not dashboard) with palette-only SVG charts |
| `automations.html` | Automation builder — trigger/condition/action steps + scripting |
| `settings.html` | Workspace / members / integrations |
| `components.html` | Component library + design tokens |

Shared: `styles.css` (all tokens & components) · `shell.js` (sidebar, topbar,
⌘K overlay) · `app.js` (shortcuts, density, tabs, toasts).

Try the keyboard: `⌘K` command menu · `G` then `C`/`D`/`I` to navigate ·
`/` focuses filters · `N` new · `?` shortcut hints.

## Design system (summary)

**Palette — strict five colors.** Contrast via opacity/mix only, never new hues.

| Color | Hex | Role | Share |
|---|---|---|---|
| Amaranth | `#933B5B` | Brand, headlines, CTAs, active, warning | 8–12% |
| Thulian Pink | `#B5728A` | Hover, secondary accent, tag tint | 4–6% |
| Brook Green | `#AABAAE` | Success, positive, filter chips | 3–5% |
| Chalk | `#E3D6BF` | All primary surfaces (`#EDE3CE` nested) | 60–65% |
| Pomelo Olive | `#9F9679` | Body text, borders, muted UI | 15–20% |

Forbidden: black, white, gradients, neon, blue, purple, `#F5F5F5`.

**Type.** Fraunces (fallback for PP Editorial New) for headlines and empty
states only — never inside data-dense UI. Inter (fallback for Söhne) for all
operational UI. JetBrains Mono for IDs, timestamps, and numeric data.

**Layout.** 8pt grid. Radii: cards 12 / buttons 8 / inputs 6 / tags 4.
Shadows only on hover/elevation, always amaranth-tinted. Density is
user-toggleable per view.

**Motion budget.** 100–240ms, ease-out, no spring/bounce, nothing over 300ms
in operational UI, skeletons instead of spinners.

### Chart accessibility note

The locked palette is intentionally low-chroma; it fails automated chroma/
contrast checks for chart marks (CVD hue separation passes). Mitigation used
throughout Reports: every value is direct-labeled in text ink, single-hue
single-series charts wherever possible, legends and captions in text, and
hover `<title>` tooltips on every mark. If charts grow past three series,
fold into "Other" or use small multiples — never new hues.

## HMS-aware mapping

This design is CRM-as-briefed, but every pattern maps 1:1 onto the existing
Hibiscus HMS backend (Django + DRF) so the same frontend system can be wired
to it without new patterns:

| Design pattern | CRM use | HMS backend equivalent |
|---|---|---|
| Editorial table + density toggle | Contacts list | `GET /users/` (employee directory) |
| Detail view: identity card + tabbed timeline | Contact record | Employee record — attendance history as the timeline (`/attendance/history/`) |
| Kanban with stage counts + rollups | Deals pipeline | Leave-application approval queue (`/leave-applications/` — pending → approved/rejected) |
| Task list with groups & recurrence | CRM tasks | Punch in/out actions, pending approvals (`/punch-in/`, `/punch-status/`) |
| Editorial report + PDF export | Pipeline health | Monthly attendance summary (`/attendance/summary/`, `/export/attendance/`) |
| Unified inbox | Email/WhatsApp/calls | Notification history (leave submitted/approved emails) |
| Automations (trigger/condition/action) | Stale-deal flags | Celery beat jobs (daily 6pm summary, Monday reminders) |
| Workspace switcher + login | Multi-workspace | `/login/` + context selection (`/context/`), branches/departments |
| Filter chips | Stage/owner filters | Department, shift, and date-range query params |

Backend logic, models, and API contracts stay untouched — this is a pure
frontend system.

## Credits

Design system built from the Hibiscus design brief (July 2026).
Fonts: Fraunces, Inter, JetBrains Mono via Google Fonts.
