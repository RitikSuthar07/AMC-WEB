# AMC React App

This is a 1:1 React conversion of the AMC Webflow HTML page.

## Project Structure

```
amc-react/
├── public/
│   └── index.html          # External CSS/font links (Webflow CSS, Plyr, Google Fonts)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Full navbar with nested dropdowns
│   │   ├── ApplyPopup.jsx      # "Choose AMC University" popup
│   │   ├── BookPopup.jsx       # Prospectus download popup
│   │   ├── VideoPopup.jsx      # YouTube video popup
│   │   ├── HeroSection.jsx     # Hero with background video
│   │   ├── BlueSlider.jsx      # Blue announcement slider
│   │   ├── BlogSection.jsx     # Blog/news cards
│   │   ├── FacultySpotlight.jsx # Faculty grid cards
│   │   ├── NewsletterSection.jsx # Newsletter + contact
│   │   └── Footer.jsx          # Footer links + copyright
│   ├── data/
│   │   ├── navData.js          # All navigation link data
│   │   └── homeData.js         # Hero, slides, faculty, blog, footer data
│   ├── styles/
│   │   └── global.css          # Inline style overrides from original HTML
│   ├── App.jsx                 # Root component
│   └── index.js                # React entry point
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Notes

- **Styles**: The original Webflow CSS is loaded via CDN in `public/index.html`. No styles were changed — the same class names from the HTML are used throughout.
- **Images & Assets**: All images load from the original Webflow CDN URLs.
- **External Scripts**: Plyr and Splide are loaded via CDN in `public/index.html`. Navbar interactions are re-implemented natively in React state.
- **Forms**: Newsletter and prospectus forms handle submission state in React (no backend — wire up your own API as needed).
