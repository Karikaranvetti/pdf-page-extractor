# PDF Page Extractor (Browser)

A small open-source tool that runs completely in the browser to extract page ranges from PDF files. No server required — files never leave the user's device.

## Features
- Upload a PDF, specify start and end pages, and extract those pages into a new PDF.
- Runs fully client-side using `pdf-lib` (no server).
- Simple, user-friendly UI ready for GitHub Pages deployment.

## How to use locally
1. Clone this repository or download the files.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox). No build step required.

## Deploy to GitHub Pages
1. Create a new GitHub repository (e.g. `pdf-page-extractor`).
2. Push the files to the repository.
3. In your repo, go to **Settings → Pages** and select the `main` branch (root) as the source.
4. Your site will be available at `https://<your-username>.github.io/pdf-page-extractor`.

## Files in this project
- `index.html` — UI and layout
- `style.css` — Styles
- `script.js` — PDF extraction logic (uses `pdf-lib` via CDN)
- `README.md` — This file
- `LICENSE` — MIT (optional — included)

## License
MIT License — feel free to reuse and modify.

---
If you'd like, I can also prepare a ready-to-upload ZIP file with these files so you can directly push to GitHub. Let me know!
