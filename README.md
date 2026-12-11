# ANANT (`ANANT_ae`) — Video Editor & Visual Storyteller Portfolio

A dark, cinematic personal portfolio built for **ANANT** (`ANANT_ae`), crafted with zero build-step dependencies so it runs immediately in any browser and deploys cleanly to GitHub Pages, Vercel, or Netlify.

## Project Structure

- `index.html` — Semantic HTML5 sections, SEO metadata, and YouTube / video preview modal
- `css/styles.css` — Dark cinematic design system (`#080808`, `#111111`, `#8B5CF6`, `#3B82F6`), glassmorphism, responsive grids, and scroll animations
- `js/data.js` — Centralized configuration for Portfolio slots, Services, Software tools, Process stages, YouTube channel settings, and Contact form endpoints
- `js/icons.js` — Custom SVG logos for Adobe After Effects, Adobe Premiere Pro, Adobe Photoshop, Adobe Illustrator, DaVinci Resolve, Services, and Workflow steps
- `js/main.js` — Preloader curtain, active nav underline, role cycler, interactive timeline scrub, category filters, modal video player, live YouTube RSS/API integration, and contact form handler
- `assets/images/` — Clean SVG placeholders for the YouTube banner and 6 portfolio thumbnail slots

## How to Customize

1. **YouTube Banner (`index.html`)**
   - Drop your custom banner image into `assets/images/` and update the `src` attribute in `index.html` under `#youtube`.
2. **Portfolio Projects (`js/data.js`)**
   - Update `window.ANANT_DATA.portfolioSlots`:
     - Set `videoType: "youtube"` and `videoSrc: "<YOUTUBE_VIDEO_ID>"` (or `videoType: "mp4"` with `videoSrc: "./assets/videos/your-edit.mp4"`),
     - Update `title`, `category`, `description`, `thumbnail`, and set `isPlaceholder: false`.
3. **YouTube Integration (`js/data.js`)**
   - Linked to `https://www.youtube.com/@ANANT_ae` with placeholder video slots by default (no original edits preloaded).
   - Add selected video entries to `youtubeConfig.featuredVideos` or paste a YouTube Data API v3 key into `youtubeConfig.apiKey` whenever you want live embeds displayed.
4. **Contact Form & Business Email (`js/data.js` & `index.html`)**
   - Pre-configured for `anantxae@gmail.com` via FormSubmit (`https://formsubmit.co/ajax/anantxae@gmail.com`) plus `mailto:anantxae@gmail.com` fallback and one-click email/brief copy.
   - Note: On the very first submission from a live domain, FormSubmit sends a one-time activation link to `anantxae@gmail.com` — click it once to activate instant inbox delivery.
   - Replace the Instagram and secondary social placeholders in `index.html` under `#contact`.

## Preview Locally

Run a static server from the project directory:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
