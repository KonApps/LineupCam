# LineupCam — GitHub Pages Website

Static site for **LineupCam: Before & After** by **KonApps** (`com.konapps.lineupcam`).

## Files Included
- `index.html` — Product overview & support page
- `privacy.html` — Google Play–compliant Privacy Policy
- `terms.html` — Terms of Use
- `styles.css` — Shared responsive stylesheet
- `favicon.png` — Option B Charcoal Ghost Reticle icon
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Quick Publish to GitHub Pages (Recommended Repo Name: `lineupcam-site`)
1. Create an empty **public** repo on GitHub named **`lineupcam-site`** (`https://github.com/k0n-ig/lineupcam-site`).
2. Push this folder:
   ```bash
   git remote add origin https://github.com/k0n-ig/lineupcam-site.git
   git push -u origin main
   ```
3. In GitHub repo **Settings → Pages**, set **Source** to **Deploy from a branch** → **`main`** / **`/ (root)`** and save.
4. Your live URLs (already wired into `lib/core/constants/app_constants.dart`) will be:
   - Overview: `https://k0n-ig.github.io/lineupcam-site/`
   - Privacy Policy (paste into Play Console): `https://k0n-ig.github.io/lineupcam-site/privacy.html`
   - Terms of Use: `https://k0n-ig.github.io/lineupcam-site/terms.html`
