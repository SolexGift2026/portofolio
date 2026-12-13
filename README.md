# SolexGift Tech Limited — portfolio + admin portal

| File | What it is |
|---|---|
| `index.html` | HTML: the page structure |
| `styles.css` | CSS: all styling (site, programme, admin portal) |
| `stitch.css` | CSS: the Stitch redesign layer (colours, layout, footer). Loaded after `styles.css`; does not change fonts or font sizes |
| `programme-settings-upgrade.sql` | Run once in Supabase: adds the admin settings, training-area editing and photo upload. |
| `app.js` | JavaScript: website, programme module, project analysis, admin portal |
| `supabase-setup.sql` | SQL (PostgreSQL): the complete database, safe to re-run |
| `reset-supabase.sql` | SQL: EMPTIES the Supabase project first (destructive; only if you want a clean start) |
| `logo.png`, `watermark.png`, `david.jpg` | Images (keep in the same folder as `index.html`) |

## Technology used
HTML5, CSS3 (no framework), vanilla JavaScript (no build step), Supabase (Auth, PostgreSQL database, Storage, Row Level Security), SQL / PL/pgSQL, supabase-js 2.45.4 (loaded from the jsDelivr CDN).

## Admin portal URLs
Always works (any host, even opened from disk):
- `https://YOUR-SITE/#/admin/login`
- `#/admin/dashboard` · `#/admin/inquiries` · `#/admin/messages` · `#/admin/projects` · `#/admin/settings` (+ `#/admin/programme`)

Clean paths (`https://YOUR-SITE/admin/login`) work once your host sends `/admin/*` to `index.html`:
- Netlify — file `_redirects`: `/admin/*  /index.html  200`
- Vercel — `vercel.json`: `{ "rewrites": [{ "source": "/admin/(.*)", "destination": "/index.html" }] }`
- Cloudflare Pages — same `_redirects` line as Netlify. GitHub Pages cannot rewrite; use the `#/admin/...` form.

The old `#/owner` address still works and forwards to the dashboard.

## Supabase project
The site is connected to `https://nkzwrycnbmblsalndpul.supabase.co` (set at the top of `app.js`).

## Clean start (optional, destroys everything in that project)
Run `reset-supabase.sql`, then in Storage delete the `payment-receipts` bucket if it exists, then continue below.

## One-time setup (about 5 minutes)
1. **Database.** Supabase → SQL Editor → New query → paste all of `supabase-setup.sql` → Run.
   It never deletes data. Existing projects: just run it again; it only adds what is missing.
2. **Create the administrator account** (skip if `solexgiftsystem@gmail.com` already exists under Authentication → Users):
   Authentication → Users → Add user → *Create new user* → email `solexgiftsystem@gmail.com`, a strong password you choose, tick **Auto Confirm User**.
   (Or choose *Send invitation* and set the password from the e-mail link.)
3. **Make it an administrator.** Run the script again, or only this part: `PART 3 → section 6` (the final `do $$ … $$` block).
   It prints a NOTICE: "Administrator … is provisioned." Check with:
   `select u.email, u.email_confirmed_at from public.admins a join auth.users u on u.id = a.user_id;`
4. **Allow the website address.** Authentication → URL Configuration: set *Site URL* to your website address and add it to *Redirect URLs*
   (needed for "Forgot password" and the visitors' sign-in link).
5. Open `…/#/admin/login` and sign in.

No password exists anywhere in the code or SQL. If you forget it: on the login page type the e-mail, choose **Forgot password**, open the e-mail link, set a new one.
Keep Authentication → *Confirm email* switched ON (admin access also requires a confirmed e-mail).

## What was changed
- Training programme: Software Development and Graphics Design removed; Microsoft Excel and Microsoft Access added (in the page and in the database). The two old areas are switched off, not deleted, so earlier applications keep their data.
- Projects: Christ the King Result Management System (completed), FCE Odugbo Matric Number Automation Workbook (completed and used), SolexGift Tech Local Server (completed), each with a "Practical use" line. Projects are now stored in `portfolio_projects` and edited at `#/admin/projects`; the built-in list is the fallback.
- Admin portal: Supabase Auth login, dashboard with real counts and 14-day chart, contact + project inquiry management, private messaging with replies, project management, contact/profile settings, password change, sign out on all devices.
- Security: every admin page re-checks `is_admin()`; the database enforces it with Row Level Security. `is_admin()` now also requires a confirmed e-mail.

## Not included
E-mail notifications (to you for new inquiries, to visitors for replies) need a provider such as Resend plus a Supabase Edge Function.

## Images and performance
- All image definitions live in `images.js`. Pre-compressed AVIF/WebP/JPG/PNG copies are in the main folder; the original files (`david.jpg`, `logo.png`, `watermark.png`) are kept (the logo PNG is still used for PDF slips).
- Images load with `width`/`height` (no layout shift), `srcset`, lazy loading and async decoding.
- **Cloudinary (optional):** run `node tools/upload-to-cloudinary.js` on your computer with your Cloudinary credentials in environment variables (the API secret is never placed in website code), then set `CLOUDINARY.cloudName` in `images.js`. If a CDN image fails, the page falls back to the local copy automatically.
