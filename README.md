# qrgen (qrcode-gen)

A small website that turns a link or any text into a QR code you can download as a PNG.

Live site: <https://qrcode-gen-khaki-mu.vercel.app>

Everything runs in the browser. Nothing is uploaded or sent to a server.

## Use

1. Paste a link or type some text.
2. Click **Generate QR code**.
3. Click **Download PNG** to save `qrcode.png` (1024 × 1024 px, white border).

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

To test the production build:

```bash
npm run build
npm run preview
```

## Deploy

The project is a static Vite site on Vercel, linked to the Vercel project `qrcode-gen`. To publish an update:

```bash
npx vercel@latest deploy --prod
```

Run `npx vercel@latest login` first if the CLI is not signed in.

## Design checks

The project follows the Impeccable rules: a light single-accent design, 4.5:1 text contrast,
and motion with a reduced-motion fallback.

Check the source files:

```bash
npm run check:design
```

Check the rendered page (start `npm run dev` first):

```bash
npx impeccable detect http://localhost:5173/
```

`npm run check:design` calls the Impeccable tool through `npx`. The first run downloads it.
`DESIGN.md` records the tokens that the design-system rules compare against.
`PRODUCT.md` records what the product does and for whom.

## Notes

- The site uses React, `lucide-react` for icons, and the `qrcode` package to draw the code.
- Panel changes use simple in and out animations. They are reduced under `prefers-reduced-motion`.
- A QR code holds a limited amount of data. Very long text shows an error instead of a code.
- `qrcode-gen.py` is the original Python script. It is not used by the website.

## Files

- `src/App.jsx` holds the page and the generate/reset logic.
- `src/components/` holds the form, the result panel, and the panel swap animation.
- `src/styles.css` holds the design tokens and animations.
- `public/favicon.svg` holds the site icon.
- `DESIGN.md` holds the design tokens and rules.
- `PRODUCT.md` holds the product facts.
