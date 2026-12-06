# srihitha — portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4. Implemented from the Stitch export in
[`design-source/stitch-export`](design-source/stitch-export); the design tokens in
[`app/globals.css`](app/globals.css) are a 1:1 translation of Stitch's Tailwind config.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

The site is a single long page: the pinned header links jump to each section and the underline follows
your scroll position. Old URLs such as `/work` redirect to `/#work`.

## Where things live

| What | Where |
| --- | --- |
| Projects (dates, copy, links, card colours, images) | [`data/projects.ts`](data/projects.ts) |
| Skills | [`data/skills.ts`](data/skills.ts) |
| Email, location, social links, nav, footer text | [`data/site.ts`](data/site.ts) |
| One-page layout: each section (home, work, skills, about, contact) | `components/sections/`, composed in `app/page.tsx` |
| Sticky header (scroll-spy nav) / footer / section heading bar | `components/layout/`, `hooks/useActiveSection.ts` |
| Project card, grid, detail modal | `components/work/` |
| Skill category / tag | `components/skills/` |
| Contact form, copy-email | `components/contact/` |
| Buttons, icons | `components/ui/` |
| Images | `public/images/` |

## To finish before publishing

- **Links** — every project `github` link is the bare `https://github.com`, `live` links are
  `https://example.com`, and the footer LinkedIn/GitHub links are bare domains (all copied from
  Stitch). Replace them in `data/projects.ts` / `data/site.ts`. Add other link types with
  `{ kind: "other", label: "…", href: "…" }`.
- **Resume** — put the file at `public/resume.pdf` (then rebuild). Until it exists, the "resume"
  nav item is inert, as in the Stitch design.
- **Project previews** — `public/images/preview-*.png` are the ~215px thumbnails that were embedded
  in the Stitch export, so they look soft in the modal. Drop higher-resolution images in with the
  same file names (or change the paths in `data/projects.ts`).
- **About section** — intentionally empty (`components/sections/AboutSection.tsx`).

## Contact

There is no form: the contact section shows an "email me" button (a `mailto:` link) and a
copy-email button, using the address in [`data/site.ts`](data/site.ts).

## Deploying to GitHub Pages

The site is a static export (`output: "export"` in `next.config.ts`; the build writes `out/`).
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and publishes it on every push to `main`.

1. Name the repository `<username>.github.io` so the site lives at `https://<username>.github.io`
   (any other name serves it under `/<repo>/` and needs a `basePath`).
2. Push to `main`.
3. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Keyboard

In the project modal: `Esc` closes, `←` / `→` move between projects (wrapping), `Tab` stays inside.
