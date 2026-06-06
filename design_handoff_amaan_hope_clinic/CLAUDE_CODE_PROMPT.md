# Build "Amaan Hope Clinic" — full-stack web app (Claude Code prompt)

> **How to use this file:** Open Claude Code in an empty project folder. Make sure the
> `ui-reference/` folder (shipped next to this file) is copied into your project root first.
> Then paste **everything below the line** as your first message to Claude Code.

---

You are building a production web application for **Amaan Hope Clinic**, a small family-run
charity in Laar village near Multan, Pakistan. It serves the village with a **free volunteer
clinic** (visiting doctors treat patients at no cost) and also runs a **small evening madrassah**
for local children. The app has two parts: a **public website** and a **role-based staff
dashboard**.

A complete, approved **UI prototype is provided in `./ui-reference/`** (static HTML + CSS + JS).
**Treat it as the exact, final visual specification.** Your job is to recreate it faithfully in a
real, modular codebase wired to **Supabase**, and deployable on **Netlify**. Read
`ui-reference/HANDOFF_README.md` and open every HTML file before you start — they define the
exact layout, copy, components, and interactions.

## 1. Tech stack — use exactly this
- **Vite + React 18 + TypeScript**
- **React Router v6** for routing
- **@supabase/supabase-js** for auth, database, and storage
- **Plain CSS design system ported from the prototype.** Do **NOT** add Tailwind, MUI,
  Chakra, styled-components, or any UI kit. The premium look depends on the provided CSS
  custom properties — reuse them verbatim.
- **ESLint + Prettier**, sensible TS strictness.
- Target deployment: **Netlify** (static SPA build + Supabase backend).

## 2. Visual fidelity — this is critical, do not redesign
- The design is **final and approved**. Match it pixel-for-pixel.
- Port `ui-reference/assets/styles.css` and `ui-reference/assets/public.css` into the app as the
  **global stylesheet(s)**. Keep **every** CSS custom property exactly (`--primary`, `--gold`,
  `--clay`, the `[data-theme="dark"]` block, radii, shadows, easing). Keep all component classes
  (`.btn`, `.card`, `.stat`, `.badge`, `.nav-item`, `.avatar`, `.table`, `.input`, etc.).
- **Dark/light theming:** reimplement `ui-reference/assets/theme.js` as a React `ThemeProvider`
  + `useTheme()` hook. It must: read/write `localStorage['ahc_theme']`, set `data-theme` on
  `<html>`, default to the OS preference on first visit, and apply the theme **before first
  paint** (inline script in `index.html`) so there is no flash. The toggle button markup/markup
  classes (`.theme-toggle` with `.i-sun`/`.i-moon`) already handle the icon swap via CSS.
- **Fonts:** keep the Google Fonts import for **Newsreader** (display serif) and **Mulish**
  (UI sans). `--font-d` = Newsreader, `--font-s` = Mulish.
- The prototype's `assets/shell.js` (dashboard sidebar/topbar) and `assets/site.js` (public
  header/footer) show the exact nav structure, labels, and icons — recreate them as React
  components (`<DashboardShell>`, `<SiteHeader>`, `<SiteFooter>`), not by running those scripts.
- Photo placeholders in the prototype (`.ph` striped boxes labelled "PHOTO — …") are intentional.
  Replace them with a reusable `<ImageSlot>` component that renders an `<img>` when a URL exists
  and the striped placeholder otherwise.

## 3. Build in modules (required)
Organize the codebase into clear feature modules. Suggested structure:

```
src/
  app/                  # router, providers, route guards, app entry
  lib/
    supabase.ts         # typed Supabase client (reads VITE_ env vars)
    types.ts            # generated/handwritten DB types
  modules/
    design-system/      # global CSS + shared UI: Button, Badge, Card, Input, Select,
                        # Textarea, Avatar, Table, StatTile, Toast, Logo, ThemeToggle,
                        # ImageSlot, SegmentedControl, ThemeProvider/useTheme
    auth/               # login page, session context, useSession, role-based guards
    public-site/        # SiteHeader, SiteFooter, SiteLayout + pages:
                        #   Home, About, Availability, News, Doctors, Volunteers,
                        #   Contact, Donate
    dashboard-shell/    # DashboardShell (Sidebar + Topbar), role-aware nav config
    clinic/             # doctor availability, appointments scheduler, booking flow
    madrassah/          # students list, student registration, attendance register
    admin/              # overview dashboard, staff accounts, posts mgmt, create post/user
  data/                 # one query module per entity (doctors, availability, appointments,
                        # students, attendance, posts, volunteers, donations)
```
Each module owns its components, hooks, and data access. Keep cross-module imports going
through `design-system` and `data/` only. Commit after each module compiles and renders.

## 4. Roles & functionality
There are **4 staff roles** plus the **public** (unauthenticated). After login, redirect by role.

- **Admin** — full access. Sees the overview dashboard (clinic + madrassah stats, weekly
  patients chart, today's appointments, upcoming doctor visits, madrassah attendance snapshot,
  recent activity feed). Manages **staff accounts** (list + create), **news posts** (list +
  create with photo upload + live preview), and can reach every clinic/madrassah screen.
- **Doctor** — sees a "you're visiting this week" banner, **their** appointments (expandable
  patient details, mark-as-seen), and a **My Availability** screen to declare future visit
  periods (date range, days of week, hours, note). Published availability feeds the public
  Availability board and the manager's scheduler.
- **Appointment Manager** — a **scheduler** (pick a currently-visiting doctor → day → see time
  slots, free vs booked) and a **booking form** (patient name/age/gender/phone/reason → pick
  doctor, day, free slot → confirm). New bookings appear in the doctor's panel.
- **Madrassah Teacher** — **students** roster (search/filter by program & gender, attendance %),
  **register student** (child details, guardian, program: Qaida/Nazra/Hifz), and **attendance**
  register (per-day present/absent/leave with live counts, "mark all present", submit).

**Public website pages** (match the prototype exactly):
- **Home** — hero, "two departments" intro (clinic primary, madrassah secondary), live
  "doctors coming soon" preview, latest news preview, donate CTA.
- **About** — story, values, timeline.
- **Availability** — live board of doctor visit periods grouped into *Visiting soon* /
  *Scheduled ahead* / *No dates yet*. Read-only; tells visitors to call the coordinator.
- **News** — featured post + filterable grid (by category).
- **Doctors** — public directory of all doctors with specialty + visit status.
- **Volunteers** — volunteer roster + "join us" CTA.
- **Contact** — info cards + message form (insert into a `messages` table) + map placeholder.
- **Donate** — impact tiers + interactive donation widget (amount, frequency, designation,
  live total). Wire the submit to create a `donations` row with status `pending` (no real
  payment gateway required for v1 — leave a clear TODO + a `// integrate payment provider here`).

## 5. Data model (Supabase / Postgres)
Create these tables (adjust naming to taste but keep the shape). Mock data in
`ui-reference/assets/data.js` shows realistic example rows for every entity — use it to seed.

- **profiles** — `id uuid (refs auth.users)`, `full_name text`, `role text check in
  ('admin','doctor','manager','teacher')`, `username text unique`, `phone text`,
  `status text default 'active'`, `avatar_tone text`, `created_at timestamptz`.
- **doctor_details** — `profile_id uuid (refs profiles)`, `specialty text`, `qualifications text`.
- **availability_periods** — `id`, `doctor_id (refs profiles)`, `start_date date`,
  `end_date date`, `days text[]` (e.g. `{Mon,Tue,...}`), `start_time time`, `end_time time`,
  `note text`, `published bool default true`, `created_at`.
- **appointments** — `id`, `doctor_id`, `patient_name`, `patient_age int`, `patient_gender`,
  `patient_phone`, `reason text`, `appt_date date`, `time_slot text`,
  `status text check in ('pending','confirmed','waiting','seen','cancelled')`,
  `created_by (refs profiles)`, `created_at`.
- **students** — `id`, `full_name`, `dob date`, `age int`, `gender`, `guardian_name`,
  `guardian_phone`, `address`, `program text check in ('Qaida','Nazra','Hifz')`,
  `enrolled_date date`, `status text default 'active'`, `created_at`.
- **attendance** — `id`, `student_id (refs students)`, `att_date date`,
  `status text check in ('present','absent','leave')`, `marked_by (refs profiles)`,
  `created_at`. Add a **unique (student_id, att_date)** constraint; upsert on submit.
- **posts** — `id`, `title`, `category text`, `body text`, `photos text[]` (storage public
  URLs), `published bool default true`, `author_id (refs profiles)`, `created_at`, `featured bool`.
- **volunteers** — `id`, `name`, `role`, `since text`, `avatar_tone`.
- **donations** — `id`, `amount numeric`, `frequency text`, `designation text`, `donor_name`,
  `donor_email`, `status text default 'pending'`, `created_at`.
- **messages** — `id`, `name`, `phone`, `email`, `topic`, `body`, `created_at` (contact form).

Provide all of this as a **single idempotent SQL migration** in `supabase/migrations/` plus a
`supabase/seed.sql` that loads the example data from `data.js`.

### Row-Level Security (enable RLS on every table)
- **Public (anon) SELECT** allowed on: `availability_periods` where `published`, `posts` where
  `published`, `volunteers`, and a public-safe view of doctors (name, specialty, qualifications,
  avatar_tone, visit status only — never phone/email).
- **anon INSERT** allowed on `donations` and `messages` only.
- **Authenticated**, role-gated writes:
  - `admin`: full read/write on all tables; only admins can write `profiles`, `posts`,
    `volunteers`, and create staff (see Auth).
  - `doctor`: read/write own `availability_periods`; read appointments where
    `doctor_id = auth.uid()`; update those appointments' status.
  - `manager`: read all doctors/availability; full read/write on `appointments`.
  - `teacher`: full read/write on `students` and `attendance`.
- Write a SQL helper `auth_role()` that reads the caller's role from `profiles` for use in policies.

## 6. Auth
- Use **Supabase email/password auth**. Staff accounts are created by an **admin** (no public
  sign-up). The prototype's login form takes a **username** — store `username` on `profiles`
  and resolve it to the account's email at login (look up email by username, then
  `signInWithPassword`), OR simplify to email login and relabel the field. Pick one and document it.
- Admin "Create account" screen calls a **Supabase Edge Function** (service-role) or
  `admin.createUser` from a secured server context to create the auth user + `profiles` row with
  the chosen role and a temporary password. Never expose the service-role key to the client.
- On load, resolve the session, fetch the `profiles` row, and **redirect by role**:
  admin→`/admin`, doctor→`/doctor`, manager→`/scheduler`, teacher→`/madrassah/students`.
- Implement `<RequireAuth roles={[...]}>` route guards. Logout clears the session and returns to
  `/login`. Keep the demo accounts from the prototype as documented seed users for local testing.

## 7. Supabase project setup (document in README)
1. Create a Supabase project; copy the **Project URL** and **anon key**.
2. Run the migration + seed (via Supabase CLI `supabase db push` or the SQL editor).
3. Create a **public storage bucket** `post-photos` for news images; wire the post editor to
   upload and store public URLs in `posts.photos`.
4. Add env vars to `.env.local` (and Netlify): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
   The service-role key (for the create-user Edge Function) goes only in Supabase function
   secrets / Netlify server env — never in client code.

## 8. Netlify deployment (set this up)
- Add a `netlify.toml`:
  ```toml
  [build]
    command = "npm run build"
    publish = "dist"
  [[redirects]]
    from = "/*"
    to = "/index.html"
    status = 200
  ```
  (The SPA redirect is required so React Router deep links work.)
- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Netlify → Site settings →
  Environment variables**.
- Document the deploy steps (connect repo → build `npm run build` → publish `dist`) in the README.
- Add Supabase project URL to allowed redirect/CORS origins as needed.

## 9. Milestones (work in this order, commit at each)
1. Scaffold Vite+React+TS, router, Prettier/ESLint, port the global CSS + ThemeProvider, and
   build the `design-system` shared components. Verify a sample page themes correctly.
2. Build the **public site** module against mock data (port `data.js` to a local fixtures file),
   all 8 pages pixel-matching the prototype, responsive + dark/light.
3. Stand up **Supabase**: migration, seed, RLS, storage bucket, typed client. Swap the public
   pages from fixtures to live queries (availability, posts, doctors, volunteers; contact +
   donate inserts).
4. Build **auth** + role redirect + guards + the dashboard **shell**.
5. Build the **clinic** module (doctor availability, scheduler, booking) wired to Supabase.
6. Build the **madrassah** module (students, registration, attendance upsert).
7. Build the **admin** module (overview dashboard with the weekly chart + activity feed, staff
   accounts, posts CRUD with photo upload, create-user Edge Function).
8. Polish, accessibility pass (focus states, labels, keyboard nav, 44px hit targets), Netlify
   deploy, and a thorough README.

## 10. Quality bar
- TypeScript strict, no `any` in module public APIs.
- Every form validates and shows the prototype's toast on success.
- Loading and empty states for every data-driven list (the prototype shows the "no results" copy).
- Mobile: the dashboard sidebar collapses into the slide-in drawer exactly as in the prototype
  (`<= 980px`); the public nav collapses into the burger drawer (`<= 940px`).
- Keep accessibility: semantic HTML, `aria-label`s on icon buttons, visible focus rings.

When in doubt about look/behavior, **open the matching file in `ui-reference/` and copy it.**
Start with milestone 1 and confirm the design system renders before moving on.
