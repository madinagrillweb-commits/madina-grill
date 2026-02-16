# Madina Grill Pro

Restaurant landing page with **orange**, **black**, and **white** theme. Built with Next.js (App Router). Responsive and mobile-friendly.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Sections

- **Hero** — Brand and tagline
- **Photos** — Gallery of images from `public/gallery/` (tap to open lightbox)
- **Videos** — Videos from `public/videos/` (inline players)
- **Contact** — Telephone (click to call) and address
- **Menu** — PDF link (view/download) and optional embed

## Placeholder data (localStorage)

All contact and menu data are stored in **localStorage** so you can change them without editing code:

- **Telephone:** `medina_grill_phone`
- **Address:** `medina_grill_address`
- **Menu PDF URL:** `medina_grill_menu_pdf_url`

Use the **gear button** (bottom right) on the site to edit these values in a form. They persist across reloads.

You can also set them in the browser console, e.g.:

```js
localStorage.setItem('medina_grill_phone', '(555) 987-6543');
localStorage.setItem('medina_grill_address', '456 Oak Ave, City, ST 67890');
localStorage.setItem('medina_grill_menu_pdf_url', 'https://example.com/menu.pdf');
```

Then refresh the page.

## Photos and videos (file placeholders)

- **Photos:** Put image files in **`public/gallery/`**. Supported: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`. They appear in the Photos section; tapping/clicking opens a full-screen lightbox.
- **Videos:** Put video files in **`public/videos/`**. Supported: `.mp4`, `.webm`, `.mov`. They appear in the Videos section with native controls.

No code changes needed—just add files and refresh.

## Mobile

The site is responsive with a hamburger menu on small screens, touch-friendly buttons, and layouts tuned for phones and tablets.

## Build for production

```bash
npm run build
npm start
```
