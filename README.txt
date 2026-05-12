╔═══════════════════════════════════════════════════════════╗
║               IRONFORGE GYM — README                     ║
║               Premium Gym Website Template               ║
╚═══════════════════════════════════════════════════════════╝

VERSION:   1.0.0
RELEASED:  May 2026
REQUIRES:  Any modern browser (Chrome 90+, Firefox 88+, Safari 14+)


─── QUICK START ────────────────────────────────────────────

1. Open index.html in your browser — no build step needed.

2. Customise brand colour:
   Open assets/css/main.css, find :root, change --red to your colour.

3. Edit text:
   All content lives in index.html — search and replace is enough.

4. Add photos:
   Put images in assets/images/.
   Replace emoji placeholders in trainer cards with:
     background: url('../images/your-photo.jpg') center/cover no-repeat;

5. Deploy:
   Upload the whole IRONFORGE/ folder to any static host
   (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.)


─── FILE STRUCTURE ─────────────────────────────────────────

IRONFORGE/
├── index.html                ← Main page
├── assets/
│   ├── css/
│   │   ├── main.css          ← Variables, reset, utilities
│   │   └── components.css    ← All UI components
│   ├── js/
│   │   ├── main.js           ← Core interactions
│   │   └── animations.js     ← Advanced effects
│   ├── images/               ← Place your photos here
│   └── fonts/                ← Self-hosted fonts (optional)
├── documentation/
│   └── index.html            ← Full developer reference
└── README.txt                ← This file


─── FEATURES ───────────────────────────────────────────────

DESIGN
  ✓ Industrial dark theme — black, steel, red, orange
  ✓ Bebas Neue display + Barlow Condensed UI fonts
  ✓ Custom dual-ring cursor with lerp animation
  ✓ Noise texture overlay for depth
  ✓ Animated geometric hero shapes (parallax)
  ✓ Red scroll progress bar

SECTIONS
  ✓ Sticky nav with blur-on-scroll + active link tracking
  ✓ Hero with animated letter-split title
  ✓ Stats band with animated counters
  ✓ Programs grid with category filter
  ✓ Trainers grid
  ✓ Monthly/Annual pricing toggle
  ✓ Testimonials
  ✓ CTA banner
  ✓ Multi-column footer

JAVASCRIPT
  ✓ Scroll reveal (IntersectionObserver — no layout thrash)
  ✓ Animated number counters (easeOut cubic)
  ✓ Magnetic button effect
  ✓ 3D card tilt on hover
  ✓ Typewriter cycling text
  ✓ Mobile navigation drawer
  ✓ Smooth anchor scroll (offset for fixed nav)

RESPONSIVE
  ✓ 5 breakpoints: 1200 / 1024 / 768 / 480px
  ✓ Mobile drawer navigation
  ✓ Testimonial touch carousel on mobile


─── CUSTOMISATION TIPS ─────────────────────────────────────

Change font:
  Replace Google Fonts @import URL in main.css.
  Update --font-display, --font-condensed, --font-body variables.

Add a section:
  Copy any <section> block in index.html.
  Add .reveal or .reveal-grid class for scroll animation.
  Add corresponding CSS in components.css.

Remove the custom cursor (if not needed):
  Delete .cursor and .cursor-ring <div>s from index.html.
  Remove cursor-related code from main.js.
  Add  cursor: auto;  to body in main.css.

Self-host fonts (recommended for production):
  Download WOFF2 files from Google Fonts or fontsource.
  Place in assets/fonts/.
  Replace @import in main.css with @font-face declarations.


─── BROWSER SUPPORT ────────────────────────────────────────

  Chrome  90+   ✓
  Firefox 88+   ✓
  Safari  14+   ✓
  Edge    90+   ✓

  Note: Custom cursor is automatically hidden on touch devices.
  clip-path used for button shapes — all modern browsers.


─── DOCUMENTATION ──────────────────────────────────────────

Full docs at:  documentation/index.html

Covers:  CSS variables reference · Component API · JS data
         attributes · Responsive breakpoints · Performance tips


─── LICENSE ────────────────────────────────────────────────

Free to use for personal and commercial projects.
Attribution appreciated but not required.


───────────────────────────────────────────────────────────
  Built with 🔥  IRONFORGE 2026
───────────────────────────────────────────────────────────
