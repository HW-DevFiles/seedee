# Seedee Lab site

Seedee’s independent AI lab and MiniMii product site. Next.js exports the React pages and Motion interactions as a static site.

## Routes

- `/` is the lab homepage: illustrated hero, Ask Seedee, Built at Seedee, a MiniMii sample, Lab Notes drafts, Trust, early access, and FAQ.
- `/minimii/` describes MiniMii, its planned setup at `#how-it-works`, a sample demo, and planned permissions.
- `/about/`, `/trust/`, `/notes/`, `/changelog/`, `/faq/`, `/experiments/`, and `/contact/` are the lab pages.
- `/privacy/`, `/terms/`, `/security/`, and `/responsible-ai/` say which legal and trust documents are still unpublished.
- `/redesign/zaro/` keeps the 22 reference captures in a gallery at `#sections`. Only this route uses the files in `public/zaro/`.

## Develop

Requires Node.js 20.9 or newer.

```sh
cd lab
npm install
npm run dev        # http://localhost:3000
```

## Build

```sh
npm run build      # writes the deployable static site to lab/out
```

`lab/out` is plain HTML, CSS, JS and images, so any static host can serve it.

## Preview the build

```sh
npm run preview    # serves lab/out locally
```

## Checks

```sh
npm run lint       # ESLint (next/core-web-vitals + TypeScript rules)
npm run typecheck  # route type generation + tsc
npm run check      # lint, typecheck and build together
```

## Notes

- Product, FAQ, guide, notes, changelog, and trust copy live in `content/`.
- Ask Seedee uses prepared answers. It is not a live AI chat.
- Early access signup is not connected. The form never reports a saved email.
- MiniMii is coming soon and the Seedee app is in the lab.
- `FOUNDER-REVIEW.md` lists unpublished company, legal, and trust details. It is not linked from the site.
- Dark mode follows the system setting until a visitor picks a theme with the header toggle.
- The home hero sky is a WebGL shader, `components/mesh-drift.tsx`. It pauses when hidden or off screen and holds still under reduced motion.
