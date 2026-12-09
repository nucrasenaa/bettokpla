# BETTOKPLA storefront

One-page product catalogue for บริษัท เบตตกปลา จำกัด, built with Next.js and Tailwind CSS. The demo has no cart or checkout; product cards open an accessible detail dialog.

## Run locally

```bash
npm install
npm run dev
```

## Catalog refresh

```bash
node scripts/prepare-catalog.mjs
```

The script fetches the fishing catalogue used for the demo and downloads product images into `public/products/bettokpla` so the storefront does not depend on remote image hosts at runtime.
