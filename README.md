# Hotels.ng Landing Page Clone

**Student Name:** Kenechukwu Onyia

---

## Setup Steps

1. **Clone** the project folder
2. Navigate into the project directory:
   ```bash
   cd hotels-ng-clone
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Install Tailwind CSS v3:
   ```bash
   npm install -D tailwindcss@3 postcss autoprefixer
   ./node_modules/.bin/tailwindcss init -p
   ```
5. Start the development server:
   ```bash
   npm start
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser

---

## Components Created

| Component | Description |
|---|---|
| `Navbar` | Sticky top navigation with phone dropdown, currency selector, account dropdown, and a mobile slide-in drawer |
| `Hero` | Full-width hero section with background image and overlay text |
| `SearchBar` | Hotel search form with city input, date picker, and Find Hotels button |
| `SuggestedDestinations` | Grid of the top 6 destination cards linking to city hotel pages |
| `TopDeals` | Six hotel deal cards with discount badges and hover dark overlay |
| `PopularCities` | Image-based city cards with gradient overlay and hover effects |
| `CityListing` | Full listing of all 36 Nigerian states with hotel counts and descriptions |
| `Newsletter` | Email subscription form and "Featured In" media logos section |
| `GetApp` | App download section with Google Play and App Store buttons, plus email unlock bar |
| `Footer` | Grouped footer links, brand info, and copyright bar |
| `Dash` | Reusable decorative blue divider used across sections |

---

## Known Limitations

- Hotel images and city photos are loaded from the live Hotels.ng CDN and may break if those URLs change
- The search bar redirects to hotels.ng rather than performing a real local search
- No live hotel availability, pricing, or booking functionality — this is a frontend clone only
- The app mockup image in the GetApp section requires a manually downloaded asset
- No routing between pages — this is a single-page static clone of the landing page only