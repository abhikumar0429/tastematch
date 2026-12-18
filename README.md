# TasteMatch

A QR dine-in ordering prototype for cafés. A guest scans the table's QR code, says what they feel like, sees the real plate and how it's made, orders, gets one "ready" notification, and pays from their phone (UPI, card, WhatsApp Pay or at the counter). No app to download.

This is a clickable demo: sign-in, WhatsApp, payments and kitchen data are simulated, and no money moves. Open the page and press **"Play the whole journey, A to Z"** to watch the full flow in about a minute.

## Files

- `index.html` – the full prototype (single page, no build step)
- `login.html` – the stand-alone sign-in page
- `img/` – dish photos
- `*.svg` – TasteMatch logo, wordmark and TM mark (light and dark)

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

It's a static site: import this repository in Vercel with the default settings (no framework, no build command).
