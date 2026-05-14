# MARLOW® — Salla Twilight Theme

Futuristic luxury streetwear theme for [Salla](https://salla.com). Built on the official
**Theme Raed** base, restyled with the MARLOW brand identity: black + butter cream (`#F4E3CF`),
custom blocky wordmark, a 3D hero video, a live Three.js background scene, glassmorphism nav dock,
and an editorial homepage.

---

## What's in this theme

| Area | File | Notes |
|------|------|-------|
| Theme config | `twilight.json` | Rebranded to MARLOW (name, description, support URL). Features/settings kept from Theme Raed. |
| Layout | `src/views/layouts/master.twig` | Adds MARLOW fonts, brand CSS tokens, SVG logo symbol, preloader, custom cursor, Three.js canvas. Keeps all Salla hooks/blocks/components. |
| Header | `src/views/components/header/header.twig` | Floating glassmorphism nav dock. Wraps Salla components: `custom-main-menu`, `salla-search`, `salla-user-menu`, `salla-cart-summary`, `salla-localization-modal`. |
| Footer | `src/views/components/footer/footer.twig` | MARLOW footer. Keeps `salla-menu`, `salla-social`, `salla-contacts`, `salla-trust-badges`, `salla-payments`, `salla-apps-icons`. |
| Homepage | `src/views/pages/index.twig` | Custom MARLOW homepage — hero 3D video, ticker, manifesto, **real products** via `<salla-products-list>`, collections, lookbook, bento gallery, **MARLOW CLUB** via `<salla-newsletter>`. |
| Styles | `src/assets/styles/04-components/marlow.scss` | All MARLOW styles (`mw-` prefixed). Imported last in `app.scss` so it overrides the base. Includes a dark reskin for product / cart / category / customer pages. |
| Scripts | `src/assets/js/marlow.js` | Preloader, custom cursor, Three.js scene, hero entrance, ticker, scroll reveals. Added to webpack as its own `marlow` bundle. |
| Assets | `src/assets/images/marlow/` | `all-3d.mov` (3D hero video), `poster.jpg`, villa + lookbook photography. Copied to `public/images/marlow/` on build. |

> **3D approach:** Salla can't host Spline scenes, so the "3D" is delivered with your real
> `All 3D.mov` render as the hero centrepiece + a live Three.js particle/wireframe background.
> Genuine 3D, no external dependency, works in every browser.

---

## Prerequisites

- **Node.js** 18+ and **pnpm** (`npm install -g pnpm`) — this theme requires pnpm.
- **Salla CLI** — `npm install -g @salla.sa/cli`, then `salla login`.
- A Salla Partner account with a store (or a test/preview store) to deploy to.

---

## Local development

```bash
cd marlow-salla-theme
pnpm install            # install dependencies
npm run watch           # webpack build + watch (compiles SCSS/JS into /public)
```

In a second terminal, run the Salla CLI preview so you see it against real store data:

```bash
salla theme preview     # live preview against your store
# or
salla theme watch       # watch + preview together
```

The CLI opens a preview URL. The homepage will show the MARLOW design with **your real
products** pulled into the "SHOP NOW" section and the newsletter wired to your store.

---

## Build for production

```bash
npm run production      # minified webpack build into /public
```

---

## Deploy to your store

```bash
salla theme push        # upload the theme to your Salla partner account
salla theme publish     # submit / publish (themes go through Salla review)
```

> Exact CLI verbs can vary by CLI version — run `salla theme --help` to confirm
> (`preview`, `watch`, `push`, `publish`, `deploy`).

---

## Customising

- **Brand colors** live as CSS variables in `master.twig` (`--mw-black`, `--mw-cream`, …)
  and are used throughout `marlow.scss`.
- **Homepage sections** are all in `src/views/pages/index.twig` — plain HTML you can edit.
  Editorial images are referenced as `{{ 'images/marlow/<file>' | asset }}`.
- **Real products** in the "SHOP NOW" section come from `<salla-products-list source="latest" limit="8">`.
  Change `source` to `sales`, `featured`, etc., or point it at a category.
- **The 3D hero video** is `src/assets/images/marlow/all-3d.mov`. Swap the file (keep the name)
  to change it. A smaller/compressed `.mp4` is recommended for faster mobile loading
  (the current `.mov` is ~37 MB).
- **Theme settings** the merchant can toggle in the Salla dashboard are defined in `twilight.json`.

---

## Notes & follow-ups

- **Product / cart / category / customer pages** keep Theme Raed's structure (they wire into
  Salla's commerce components) and get a dark MARLOW skin via the reskin block at the bottom
  of `marlow.scss`. They're functional but less bespoke than the homepage — a good next pass
  is to give the product page the same editorial treatment as the homepage.
- **Three.js** is loaded from a CDN in `master.twig`. If you prefer it bundled, `pnpm add three`
  and `import * as THREE from 'three'` at the top of `marlow.js`, then remove the CDN `<script>`.
- Test RTL (Arabic) — the base theme supports `dir="rtl"`; MARLOW's `mw-` layout is mostly
  symmetrical but review the nav dock and hero on an Arabic store.
