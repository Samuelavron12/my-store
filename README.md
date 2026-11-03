# Avron Group portfolio

Plain HTML/CSS/JS — no build step. Open `index.html`, or deploy the folder on Vercel / Netlify / GitHub Pages.

## Edit
- `site.js` — name, headline, services, contact links (empty contact fields are hidden)
- `apps.js` — your apps. Add one by copying a block; set `status: 'available'` and point `file` to the APK.
- `downloads/` — put the APK files here (names must match `apps.js`), **or** use a GitHub Releases link
  (`https://github.com/YOU/pulse-track/releases/latest/download/pulse-track.apk`) so every new release updates the button.

## Notes
- Android only for the APKs; the page tells iPhone/desktop visitors.
- Vercel/Netlify serve `.apk` files fine. GitHub files must be under 100 MB.
