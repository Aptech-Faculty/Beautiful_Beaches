# BeautyOfBeaches

**Discover the World's Most Beautiful Shores.**

BeautyOfBeaches is a responsive Single Page Application (SPA) built with HTML5, CSS3, ES6+ JavaScript modules, Bootstrap 5 layout utilities, Font Awesome icons, and jsPDF for offline beach dossier generation.

## Features

- **Editorial Magazine Homepage**: Full-bleed hero cover, integrated search bar, featured beaches, four geographical zone previews, popular shoreline strip, and coastal stewardship editorial.
- **Four Geographical Zones**: Dedicated views for **North Zone**, **South Zone**, **East Zone**, and **West Zone** covering 12 geographically accurate beaches across 6 continents/oceans.
- **Beach Detail Dossiers & Offline Downloads**: Comprehensive destination breakdowns (location, natural attractions, activities, seasonal windows, nearby sights, and travel tips) with working **PDF** (via `jsPDF`) and **DOC-compatible** Word document downloads.
- **Interactive Search & Multi-Facet Filtering**: Filter beaches dynamically by beach name, country, zone, or coastal category with a helpful empty state.
- **Photography Gallery & Lightbox**: Category-filtered responsive grid (`All`, `Tropical`, `Island`, `Sunset`, `Adventure`, `Coastal`) with Previous/Next/Keyboard lightbox navigation.
- **About Us, Contact Us, Feedback & Separate Queries**: Client-side validated forms with `localStorage` persistence for star-rated feedback and visitor queries, plus clearly labeled sample organization details.
- **Travel & Advertisements + Site Map**: Sample transport and accommodation partner cards (bus, domestic/international flights, packages, resorts) and a complete clickable Site Map.
- **Header Demo Visitor Counter**: Persistent per-session browser visitor counter stored in `localStorage` + `sessionStorage`.
- **Bottom Live Ticker**: Real-time date/clock via `Date` + `setInterval` and opt-in HTML5 Geolocation with user explanation modal and graceful fallback.

## Project Structure

```text
BeautyOfBeaches/
├── index.html
├── README.md
├── assets/
│   └── images/
│       └── fallback-coast.svg
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
└── js/
    ├── app.js
    ├── navigation.js
    ├── destinations.js
    ├── search.js
    ├── gallery.js
    ├── feedback.js
    ├── contact.js
    ├── visitor-counter.js
    ├── location-ticker.js
    └── downloads.js
```

## Running Locally

Because the application uses native ES6 modules (`<script type="module">`), serve the folder over HTTP rather than opening `index.html` via `file://`:

```bash
# Option 1: Python built-in HTTP server
python -m http.server 8080

# Option 2: Node serve / npx
npx serve -p 8080
```

Then open `http://localhost:8080` in Chrome, Firefox, Edge, or Safari.
