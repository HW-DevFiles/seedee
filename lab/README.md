# Seedee Lab site

The single-scroll landing site for Seedee, the lab that products such as MiniMii ship out of. It is built with Next.js (App Router), React and Motion and exported as a static site.

Routes: `/` (landing, with `#work` and `#lab` anchors) and `/minimii/` (product page, with a `#how-it-works` anchor).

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

- Text uses the native system sans stack; no webfonts are bundled.
- Entrances respect `prefers-reduced-motion`: content is fully visible at first paint and hover movement is off.
- `assets/` holds the only images used: the Cyrus and Mags character renders and the MiniMii app icon.
- The domain and contact lines are placeholders. Nothing here downloads, signs up or sends data.
