# Swarajya Engineering Experience

Static website (HTML/CSS/JS) showcasing Maratha fort engineering with a focus on water management, food storage, and architecture.

## Run locally
Open `index.html` directly in a browser, or use any simple static server.

## Publish on GitHub Pages
1. Create a new GitHub repository (example: `swarajya-engineering-experience`).
2. Upload/push these files to the repository root:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `.nojekyll`
3. In GitHub:
   - Go to **Settings** -> **Pages**
   - Under **Build and deployment**:
     - **Source**: `Deploy from a branch`
     - **Branch**: `main` and folder `/ (root)`
   - Click **Save**
4. Wait 1-3 minutes.

Your site will be available at:
`https://<your-username>.github.io/<repo-name>/`

## Notes
- The map uses Leaflet and public tile servers. If tiles are blocked on your network, the site will still show markers + details and will attempt tile-provider fallbacks.
