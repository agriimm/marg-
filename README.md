# MARG - one route. every answer.

MARG is a one-step travel companion app concept for the modern Indian traveller - routes, live fares, local transport, stays, food, and emergency SOS, all in one place.

Built by **Team Pheonix** for **Metamorphs Hackathon 2026** (Travel & Tourism track).

**Live site:** https://agriimm.github.io/marg-/

## Team Pheonix

- Agrim Mishra
- Parth Jaiswal
- Vivek Kumar Shaw
- Chandan Rai

## What's in this repo

| File | Purpose |
|---|---|
| `index.html` | Homepage - hero, services, differentiators, prototype screens, roadmap |
| `pitch.html` | Full proposal - problem statement, technical approach, feasibility, references, team |
| `styles.css` | All styling - colors, type, layout |
| `script.js` | Mobile nav, scroll animations, hero route-line drawing |

No build step, no dependencies, no framework. Open `index.html` directly in a browser, or serve the folder with any static host.

## Running it locally

Just open `index.html` in a browser - or, for auto-reload while editing, use the VS Code **Live Server** extension and right-click → "Open with Live Server".

## Tech approach (summary)

- **Backend/DB:** Firebase Realtime DB / Firestore (alt: Node.js + Express + MongoDB Atlas)
- **Maps:** Google Maps API / Mapbox + Geolocation API
- **Auth:** Firebase Auth (email, phone OTP, Google) behind an explicit consent screen
- **Storage/Sync:** Firebase Cloud Storage, auto-sync
- **Security:** Firebase Security Rules, encryption for sensitive fields, in-app privacy policy

See `pitch.html` for the full breakdown, feasibility analysis, and cited references.

## License

Built for Metamorphs Hackathon 2026 submission by Team Pheonix.
