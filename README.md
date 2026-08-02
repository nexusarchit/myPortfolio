# Archit Anand — Portfolio Website

A personal portfolio site built around a **Blueprint / Schematic** design system — the page is styled like a technical drawing / engineering spec sheet, complete with drafting rulers, corner registration marks, dimension-line dividers, and schematic project cards.

**Live demo:** [add your deployed URL here]

---

## ✦ Features

- **Custom drafting-frame design system** — fixed side rulers with scale/revision labels, corner registration marks, and a full-bleed blueprint grid background that frames the whole layout instead of leaving empty margins.
- **Schematic project cards** — expandable `<details>` cards with drafted corner brackets and spec-row callouts (stack, role, status).
- **Scroll-driven interactions** — a ruler-style scroll progress bar, section dividers that "draw" outward into view, and staggered reveal animations across the skills, timeline, and certification sections.
- **Accessible by default** — all animation is skipped automatically for users with `prefers-reduced-motion` enabled.
- **Fully responsive** — from a wide desktop drafting-table layout down to a collapsible mobile nav; the decorative ruler frame hides gracefully below 900px.
- **Zero dependencies** — no frameworks, no build step. Semantic HTML, hand-written CSS (custom properties + Grid), and vanilla JS using `IntersectionObserver` for every animation trigger.

## ✦ Tech Stack

| Layer | Tech |
|---|---|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom properties, Grid, Flexbox) |
| Behavior | Vanilla JavaScript (`IntersectionObserver`, no libraries) |
| Fonts | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) via Google Fonts |

## ✦ Project Structure

```
archit-portfolio/
├── index.html          # Main page — hero, about, skills, work, education, certifications, contact
├── css/
│   └── style.css        # Full design system + responsive rules + scroll-animation styles
├── js/
│   └── script.js         # Mobile nav, scroll progress bar, staggered reveal animations
└── assets/
    └── Arc_resume_v01.pdf  # Downloadable resume
```

## ✦ Getting Started

Clone the repo and serve it with any static/local server (fonts and some hover states need a real server, not a plain double-click open):

```bash
git clone https://github.com/nexusarchit/myPortfolio.git
cd myPortfolio

# using VS Code Live Server, or:
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:PORT` in your browser.

## ✦ Deployment

This is a static site — deploy it anywhere that serves static files:

- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / root
- **Vercel:** `vercel deploy` or connect the repo
- **Netlify:** drag-and-drop the folder or connect the repo

## ✦ Customization

- Colors, fonts, and spacing are all controlled via CSS custom properties at the top of `css/style.css` (`:root`).
- Section content lives directly in `index.html` — update the hero, skills, projects, education, and certifications sections as your experience grows.
- Swap `assets/Arc_resume_v01.pdf` with an updated resume any time; the filename is referenced in the "Download Resume" button in `index.html`.

---

## ✦ About Me

**Archit Anand**
Computer Science undergraduate (B.Tech, Poornima University, Jaipur) specializing in full-stack and backend development — REST API design, relational databases, and secure application architecture. Currently building [MySafeSpeak](https://github.com/nexusarchit), a role-based anonymous workplace reporting platform.

- 📍 Jaipur, Rajasthan, India
- 📧 [nexusarchit@gmail.com](mailto:nexusarchit@gmail.com)
- 💻 GitHub: [github.com/nexusarchit](https://github.com/nexusarchit)
- 🧩 LeetCode: [leetcode.com/u/arxchit](https://leetcode.com/u/arxchit)
- 🔗 LinkedIn: [linkedin.com/in/arxchit](https://www.linkedin.com/in/arxchit/)

## ✦ License

This project is open for reference and learning. If you fork or reuse the design system, a credit back to this repo is appreciated. Please don't republish the content (resume details, project write-ups) as your own.

---

<p align="center">Designed & built by <strong>Archit Anand</strong></p>
