# Focus Garden

A cozy focus timer web app. A pixel Framework laptop builds itself while the room around it grows into a greenhouse.

## What's in the folder

- `index.html` is the app
- `app.js` adds notifications, the install button, offline support and Apple Music
- `manifest.webmanifest` sets the app name, icon and standalone window
- `sw.js` caches everything so it works offline
- `icons/` holds the app icons
- `fonts/` holds Pixelify Sans and Inter, served locally

## Run it locally

From this folder:

    python3 -m http.server 8000

Then open http://localhost:8000

## Put it online

Upload the whole folder to any static host. It needs HTTPS for install and offline support.

- GitHub Pages: push the folder to a repo, then Settings > Pages
- Netlify or Vercel: drag the folder onto the dashboard
- Cloudflare Pages: connect the repo or upload the folder

## Install it

- Chrome or Edge on desktop: click "Install app" on the page, or the install icon in the address bar
- Safari on Mac: File > Add to Dock
- iPhone or iPad: Share > Add to Home Screen

## Notes

- The garden grows while you focus and is saved in your browser. Use "Peek at your future garden" to preview it, and "Reset garden" to start over

- Focus music: paste an Apple Music link in the Focus music section. Full songs play when you're signed in to Apple Music in that browser; otherwise you get previews

- Click "Notify me when time is up" once to allow notifications
- Settings, task name and today's shelf are saved in your browser on that device only
- Brand fonts: if Pixeloid Sans FW and Graphik are installed on your computer, the app uses them; otherwise it uses Pixelify Sans and Inter
- After changing files, bump `CACHE` in `sw.js` (for example `pxlap-v2`) so installed copies update
