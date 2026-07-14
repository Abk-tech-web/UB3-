# UB3 site

A Vite + React project containing:

- `/` — the public UB3 marketing site (`src/pages/CompanySite.jsx`)
- `/leadership` — the leadership login/dashboard portal (`src/pages/LeadershipPortal.jsx`)

Both pages are converted 1:1 from the original Claude-artifact components —
no design or copy was changed. The **only** functional change is how the
leadership portal saves data: the original used `window.storage`, an API
that only exists inside Claude's artifact sandbox. Outside that sandbox
(i.e. once deployed) that API doesn't exist, so this project swaps it for
[Firebase Firestore](https://firebase.google.com/docs/firestore), a free
real-time database. That change lives entirely in
`src/pages/LeadershipPortal.jsx`'s `getJSON`/`setJSON` helpers and
`src/lib/firebase.js` — every other line of both pages is untouched.

## 1. Create a Firebase project (free)

1. Go to <https://console.firebase.google.com/> and create a new project
   (Google Analytics is optional, you can turn it off).
2. In the project, go to **Build → Firestore Database → Create database**.
   Start in **production mode** (or test mode while you're setting up —
   see the security note below).
3. Go to **Project settings → General → Your apps**, click the **`</>`**
   (web) icon, register an app (no need for Firebase Hosting), and copy
   the `firebaseConfig` values shown.

## 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in the six `VITE_FIREBASE_*` values from the config you copied above.

## 3. Run locally

```bash
npm install
npm run dev
```

Visit the printed local URL. `/` is the public site, `/leadership` is the
portal.

## 4. Deploy

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

### Deploy on Vercel

1. Go to <https://vercel.com/new> and import the GitHub repo. Vercel
   auto-detects the Vite framework — no config needed beyond what's
   already in `vercel.json` (SPA routing).
2. Before the first deploy (or right after, then redeploy), add the same
   six `VITE_FIREBASE_*` variables from your `.env` under
   **Project Settings → Environment Variables**.
3. Deploy. Firestore reads/writes will now work in production exactly as
   they did against `window.storage` in the artifact sandbox.

## Security note

The leadership portal hashes passwords client-side and ships a hardcoded
temp password (`UB3-Welcome-2026`) in the readable source — fine for an
internal prototype, but treat it as a demo-grade auth system, not
something to expose real sensitive data behind. If you want to harden it
later, the two next steps would be: (1) add
[Firestore security rules](https://firebase.google.com/docs/firestore/security/get-started)
so only authenticated writes are allowed, and (2) move authentication to
Firebase Auth instead of hand-rolled password hashing.
