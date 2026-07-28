# Deploying this portfolio (GitHub + Vercel)

This is a complete Next.js app. `data.json` lives in `/data` and both
`app/page.jsx` (homepage) and `app/projects/[slug]/page.jsx` (project
detail pages) import it directly — same file the content tool edits.

## 1. Test it locally first (optional but recommended)

```bash
cd portfolio-app
npm install
npm run dev
```

Open http://localhost:3000 — you should see the homepage rendering
from `data.json`, and `/projects/restaurant-voice-agent` (or any other
slug in your data) should load its detail page.

## 2. Push to GitHub

If you don't already have a repo:

```bash
cd portfolio-app
git init
git add .
git commit -m "Initial portfolio"
```

Create a new empty repository on GitHub (github.com → New repository —
don't initialize it with a README, since you already have files), then:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

## 3. Connect Vercel to the repo

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub
   account (this is what lets Vercel see your repos).
2. Click **Add New → Project**.
3. Select the repository you just pushed. Vercel auto-detects it's a
   Next.js app — you shouldn't need to change any build settings
   (build command `next build`, output handled automatically).
4. Click **Deploy**. First deploy takes a minute or two.

You'll get a live URL like `your-repo.vercel.app` immediately. You can
attach a custom domain later from the project's **Settings → Domains**
tab if you have one.

## 4. The update workflow, going forward

This is the part that closes the loop with your content tool:

1. Open `data.json` in the content tool (or a text editor), make
   changes, save.
2. Copy the updated `data.json` into this project's `/data/data.json`
   (overwrite it).
3. Commit and push:
   ```bash
   git add data/data.json
   git commit -m "Update portfolio content"
   git push
   ```
4. Vercel is watching your GitHub repo — every push to `main`
   automatically triggers a new deployment. No manual redeploy step,
   no dashboard clicking. Within ~30-60 seconds your live site
   reflects the new `data.json`.

Adding a new project is the same flow: add it in the content tool,
export/save `data.json`, commit, push — a new page at
`/projects/<its-slug>` appears automatically, since `generateStaticParams`
in `app/projects/[slug]/page.jsx` reads every project slug from
`data.json` at build time.

## 5. Before your first deploy, a few things to fill in

- Add your real `resume.pdf` to `/public` (see the note file there)
  — it needs to exist for the Resume section's download links to work.
- Open `data/data.json` and replace the placeholder `profile.name`,
  `profile.email`, `profile.github`, `profile.linkedin` with your
  real info.
- Double check each project's `github` and `demo` URLs — empty ones
  are hidden automatically, but any real links should be filled in.

## Notes

- Vercel's free (Hobby) tier is enough for a personal portfolio —
  static pages like this cost effectively nothing to host.
- Every git push creates a **preview deployment** on its own URL
  first if you push to a branch other than `main`; pushing directly
  to `main` deploys straight to production. Useful if you want to
  review content changes before they go live — push to a branch,
  check the preview URL Vercel comments on the PR, then merge.
