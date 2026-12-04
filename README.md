# Wedding website

A static site (HTML + CSS + vanilla JS) with one serverless function for RSVPs, hosted on Vercel.

```
index.html            page skeleton (rarely edited)
css/styles.css        all styling
js/content.js         ALL the text, dates, photos  ← edit this to update the site
js/main.js            fills the page from content.js, countdown, RSVP submit
api/rsvp.js           Vercel Function: POST /api/rsvp → validates → Google Sheet
assets/photos/        images
docs/rsvp-google-sheet.gs   the Google Apps Script that writes RSVPs to a Sheet
```

## Run it locally

```powershell
npm run preview
```
Opens a static server at http://localhost:3000. The RSVP form needs the function, so to test it too:

```powershell
npm run dev
```
`vercel dev` emulates Vercel on your machine (static files + `/api`). The first run asks you to log in and link the project.

## How deployment works

```
your PC ──git push──▶ GitHub (Palmaf0x/wedding) ──webhook──▶ Vercel builds & deploys
```

1. **Git** tracks changes locally. `git add` stages, `git commit` snapshots, `git push` uploads to GitHub.
2. **GitHub** holds the repo. Vercel's GitHub App watches it.
3. **Vercel** gets a webhook on every push and deploys that commit:
   - Push to **`master`** (the production branch) → **production deployment**, served at your main URL.
   - Push to **any other branch** / open a PR → **preview deployment** at a unique URL. Vercel comments that URL on the PR. Production is untouched.
   - Merge the PR → that's a push to `master` → production updates.

There is no build step: Vercel serves the files as-is and turns each file in `/api` into a function.

### One-time setup (already done / to do)

1. Import the repo: https://vercel.com/new → pick `Palmaf0x/wedding` → Framework preset: **Other** → Deploy.
2. Environment variable: Project → Settings → Environment Variables → `RSVP_WEBHOOK_URL` (see `docs/rsvp-google-sheet.gs`). Tick Production and Preview.
   Env vars are baked into a deployment when it is created, so **redeploy after changing one**.
3. Custom domain (optional): Project → Settings → Domains → add `yournames.com`. Vercel shows the DNS records to add at your registrar (an `A` record for the apex, a `CNAME` for `www`). HTTPS is automatic.

## Everyday updates

```powershell
git switch -c update-schedule        # new branch for the change
# edit js/content.js
git add js/content.js
git commit -m "Update schedule times"
git push -u origin update-schedule   # → preview URL, check it on your phone
```
Then open a PR on GitHub and merge it → live in ~30 s.

Small fix and confident? Commit straight to `master` and push: it goes live directly.

### Rolling back
Vercel dashboard → Deployments → pick an older production deployment → **Promote to Production** (instant). Or `git revert <commit>` and push.

## Adding photos
1. Copy images into `assets/photos/`. Keep them under ~400 KB each (export at 2000 px wide, JPEG quality ~80).
2. Reference them in `js/content.js` (`photos.hero`, `photos.gallery`, or a story item's `photo`).
