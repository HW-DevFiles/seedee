# Seedee Lab site

Seedee’s independent software lab and MiniMii product site. Next.js exports the React pages and Motion interactions as a static site.

## Routes

- `/` introduces the projects at `#work`, with an expandable comparison at `#compare`. Other anchors include `#seedee-app`, `#features`, `#use-cases`, `#lab`, `#faq` and `#contact`.
- `/minimii/` describes the product and its planned setup at `#how-it-works`.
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

- The global styles in `app/globals.css` define the palette, native system fonts, spacing, buttons and shared navigation. CSS modules hold page and section styles.
- Dark mode follows the system setting until a visitor picks a theme with the header toggle. `lib/theme.ts` sets `data-theme` on `<html>` before first paint, `app/theme.css` holds the dark palette, and `app/arcade-dark.css` restyles the home page sections so the captures in `src/sections` stay verbatim.
- The mobile menu, project comparison, use cases and FAQ use native disclosure controls. Reduced motion keeps content visible at first paint and disables hover movement and smooth scrolling.
- The home hero's sky is a WebGL shader, `components/mesh-drift.tsx`, adapted from [RED LIGTHS by @leogarcez004](https://21st.dev/community/shaders/red-ligths-9cfec2ec-9ce5-42e4-ae92-06798480a545). It pauses when hidden or off screen and holds still under reduced motion.
- [Local artwork](assets/README.md) includes two illustrated backgrounds alongside the original characters and app icon.
- MiniMii is coming soon and the Seedee app is in the lab. Until a public contact address is available, the contact section in `components/questions.tsx` directs readers to the FAQ.
