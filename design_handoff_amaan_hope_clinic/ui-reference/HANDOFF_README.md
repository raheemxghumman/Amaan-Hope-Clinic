# Handoff: Amaan Hope Clinic — public site + role-based staff dashboard

## Overview
A web app for **Amaan Hope Clinic**, a family-run charity in Laar village (near Multan, Pakistan).
It pairs a **public marketing/info website** with a **role-based internal dashboard** for running a
free volunteer clinic and a small evening madrassah. This bundle is the **approved UI**.

## About the design files
The files in `ui-reference/` are **design references built in HTML/CSS/JS** — high-fidelity
prototypes showing the intended look and behaviour. They are **not** the production codebase.
The task (see `CLAUDE_CODE_PROMPT.md`) is to **recreate these designs in a real modular app**
(Vite + React + TypeScript) wired to **Supabase** and deployed on **Netlify**, reusing the
prototype's CSS design system verbatim so the look is preserved exactly.

## Fidelity
**High-fidelity (hifi).** Final colours, typography, spacing, components, copy and interactions.
Recreate pixel-for-pixel by porting the provided CSS and rebuilding the markup as components.

---

## Design tokens (from `ui-reference/assets/styles.css`)
All tokens are CSS custom properties and **flip by `[data-theme]`**. Port them as-is.

**Type:** Display = **Newsreader** (serif, weights 400–700, used at `font-weight:500–600`).
UI = **Mulish** (sans, 400–900). `--font-d`, `--font-s`.

**Brand (light → dark):**
- `--primary` emerald `oklch(0.495 0.088 162)` → `oklch(0.680 0.108 161)`
- `--primary-deep`, `--primary-soft`, `--primary-mid` (soft/mid are tints used for fills/hover)
- `--gold` brass `oklch(0.715 0.102 78)` → `oklch(0.800 0.110 82)`, plus `--gold-deep`, `--gold-soft`
- `--clay` terracotta accent `oklch(0.605 0.105 50)` (+ `-deep`, `-soft`)

**Surfaces/ink (light):** `--paper` warm ivory `oklch(0.985 0.007 95)`, `--surface` near-white,
`--surface-2/3` step tints, `--ink` `oklch(0.255 0.022 165)`, `--ink-soft`, `--ink-faint`,
`--line`, `--line-strong`. **Dark** swaps to deep emerald-charcoal: `--paper`
`oklch(0.190 0.014 168)`, surfaces lighter steps, ink warm off-white.

**Semantic:** `--ok`, `--warn`, `--danger`, `--info` each with a `-soft` fill.

**Radii:** `--r-xs 8 / -sm 11 / -md 14 / -lg 20 / -xl 28 / -2xl 36 / -pill 999`.
**Shadows:** `--sh-sm / -md / -lg`, plus `--sh-gold`. **Easing:** `--ease cubic-bezier(0.22,0.7,0.28,1)`.
**Focus ring:** `--ring` = `0 0 0 3px var(--primary-soft)`.

## Shared components (classes already in the CSS)
`.btn` (+ `-primary -gold -clay -ghost -soft -quiet -danger`, sizes `-sm -lg -block`),
`.badge` (+ `-ok -warn -danger -info -clay -gold -neutral`, `.dot`), `.card` / `.card-pad`
/ `.card-hover`, `.stat` (`.k`/`.v`/`.meta`/`.trend`), `.field`/`.input`/`.select`/`.textarea`
/`.input-group`/`.seg`, `.avatar` (`.sm -lg .clay .gold .info .ring`), `.table`, `.logo`
(`.logo-mark` crescent+gold-dot roundel, `.logo-word`), `.theme-toggle` (CSS-driven sun/moon
swap), `.ph` image placeholder (`.ph-green` / `.ph-gold`), `.toast`, `.weekstrip`.
Dashboard shell: `.app/.side/.side-nav/.nav-item/.topbar/.content` + mobile drawer (`.scrim`).
Public chrome (`public.css`): `.nav/.nav-links/.nav-drawer`, `.site-footer`, `.avail-card`,
`.post-card`, `.doc-card`, `.pillar`, `.cta-band`, `.grid-3/-4`, `.statline`.

## Theming behaviour (`ui-reference/assets/theme.js`)
Sets `data-theme` on `<html>` from `localStorage['ahc_theme']`, defaulting to OS preference.
Must run **before first paint** (no flash). `toggleTheme()` flips and persists. Rebuild as a
React `ThemeProvider` + `useTheme()`; keep the same localStorage key and no-flash inline script.

---

## Screens / views

### Public site (uses `assets/site.js` header/footer + `public.css`)
- **Home** (`index.html`) — hero ("Free healthcare, given with care." — clinic primary, madrassah
  a light secondary mention), "two departments" pillars, live "doctors coming soon" preview (3
  cards), latest-news preview (3 cards), donate CTA band.
- **About** (`about.html`) — story split hero w/ stats, values (3 cards), 5-step timeline, CTA.
- **Availability** (`availability.html`) — coordinator-call notice, doctor visit periods grouped
  *Visiting soon / Scheduled ahead / No dates yet*. Read-only.
- **News** (`news.html`) — featured post + category filter (segmented) + post grid.
- **Doctors** (`doctors-public.html`) — stat line + grid of all doctors w/ specialty & visit status
  (gold ring avatar = visiting soon).
- **Volunteers** (`volunteers.html`) — volunteer roster grid + "join us" split section.
- **Contact** (`contact.html`) — 4 info cards + message form (→ `messages` table) + map placeholder.
- **Donate** (`donate.html`) — impact tiers + bank details + interactive widget (frequency,
  amount incl. custom "Other", designation, live total) → creates a `donations` row.
- **Login** (`login.html`) — split brand panel + form, demo-account autofill, theme toggle,
  role-based redirect.

### Dashboard (uses `assets/shell.js` role-aware sidebar/topbar)
- **Admin overview** (`app/admin.html`) — greeting, 4 stat tiles w/ trend badges, **weekly
  patients bar chart** (CSS bars, one gold-highlighted), today's appointments, upcoming visits,
  madrassah program attendance bars, recent-activity feed.
- **Doctor** (`app/doctor.html`) — "visiting this week" banner + week strip, stats, expandable
  appointment cards (patient detail grid, mark-as-seen / notes).
- **Doctor availability** (`app/doctor-availability.html`) — upcoming/past visit periods + form to
  publish a new period (date range, day picker, hours, note).
- **Scheduler** (`app/manager.html`) — doctor picker (currently visiting) → day bar → slot
  timeline (free vs booked).
- **Booking** (`app/book.html`) — patient form + doctor/day/slot picker + live booking summary.
- **Madrassah students** (`app/madrassah-students.html`) — stats + search/filter + table w/
  attendance bars.
- **Register student** (`app/madrassah-register.html`) — 3-step form (child, guardian, program).
- **Attendance** (`app/madrassah-attendance.html`) — date + program filter, live present/absent/
  leave counts, per-student segmented control, "mark all present", submit.
- **Posts** (`app/posts.html`) — published posts list w/ edit/delete.
- **New post** (`app/new-post.html`) — editor (category, title, body, photo upload) + **live
  homepage preview**.
- **Staff accounts** (`app/users.html`) — roster w/ role badges + status.
- **Create account** (`app/new-user.html`) — role picker (doctor fields conditional), temp password.
- **Doctors & availability** (`app/doctors.html`) — role-aware (admin/manager) doctor list w/
  filters + book action.

## Interactions & behaviour
- Theme toggle everywhere (persisted, no-flash). Toasts on every successful form submit.
- Public nav: sticky, shadow-on-scroll, burger drawer `<= 940px`.
- Dashboard: sticky topbar, sidebar collapses to slide-in drawer `<= 980px` (scrim closes).
- Doctor appointments: accordion expand. Attendance: segmented per student updates live counts.
- Booking & donate: live summary/total recompute on input. News: client-side category filter.
- Availability/doctor cards: hover lift; "visiting soon" = emphasized border + badge.

## State / data
Mock shapes live in `ui-reference/assets/data.js` (doctors, volunteers, posts, students,
appointments, users) — they map 1:1 to the Supabase tables defined in `CLAUDE_CODE_PROMPT.md`
(§5). The `tone` field on people = avatar colour variant (`'' | clay | gold | info`).

## Roles
`admin` (full), `doctor` (own availability + own appointments), `manager` (scheduler + bookings),
`teacher` (students + attendance). Login redirects by role. See prompt §6 for auth approach.

## Assets
No binary assets — the logo is pure CSS (`.logo-mark`), icons are inline SVG, photos are
intentional striped placeholders (`.ph`). Fonts load from Google Fonts (Newsreader, Mulish).
Replace placeholders with real images via an `<ImageSlot>` component + Supabase storage.

## Files in this bundle (`ui-reference/`)
- `index.html`, `about.html`, `availability.html`, `news.html`, `doctors-public.html`,
  `volunteers.html`, `contact.html`, `donate.html`, `login.html`
- `app/` — all 13 dashboard screens
- `assets/styles.css` (design system + dashboard shell), `assets/public.css` (public chrome),
  `assets/theme.js` (theming), `assets/site.js` (public header/footer), `assets/shell.js`
  (dashboard sidebar/topbar), `assets/data.js` (mock data → DB shapes)
- `CLAUDE_CODE_PROMPT.md` — the paste-ready build prompt (Supabase + Netlify + modular plan)
