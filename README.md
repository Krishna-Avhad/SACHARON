I inspected the repository contents (index.html, style.css, script.js and four project images) and then generated a README.md describing the project, how to run it locally, notes about the image paths (there's an assets/ path in index.html but images are in the repo root), and suggestions for next steps. Below is the README I created — if you want, I can commit it to the repository for you.

```markdown name=README.md
# SACHARON — Portfolio (Ajibola UI/UX clone)

A static UI/UX portfolio site (Ajibola — UI/UX + 3D Design style) implemented with plain HTML, CSS and JavaScript. This repository contains a complete front-end portfolio clone showcasing interactive hero animations, custom cursor, project cards with parallax, and other UI flourishes.

Live demo: (Not provided) — open index.html locally or serve with a static server.

## Features
- Minimal, visually-rich portfolio layout with Hero, Projects, About, Contact, and Footer sections
- Custom cursor + follower with interactive scaling
- Loading screen with progress counter
- Scroll-reveal animations and parallax effects on project images
- Responsive mobile menu and smooth anchor scrolling
- Clean CSS using custom properties and type scale
- No build tools required — static files only

## Tech
- HTML5
- CSS3 (custom properties, animations)
- Vanilla JavaScript (ES6+)
- Images (PNG previews)

## Preview
(Repository includes project preview images:)
- project_tesla.png
- project_chrome.png
- project_remora.png
- project_garden.png

You can preview the site by opening `index.html` in a browser or serving the folder via a local HTTP server.

## Getting started / Run locally

Recommended simple ways to run the site locally:

- Open locally
  - Double-click `index.html` or open it via browser (file://). Note: some browser features (e.g., fetch or certain scripts) may be restricted by file:// policies.

- Using Python (recommended)
  - Python 3:  
    python -m http.server 8000
  - Then open http://localhost:8000 in your browser.

- Using Node (http-server)
  - Install: npm install -g http-server  
    Serve: http-server -c-1
  - Then open the displayed local URL.

## Project structure
- index.html — main markup for the portfolio
- style.css — complete stylesheet with layout, animations, and components
- script.js — client-side interactivity (cursor, loader, reveal, parallax, counters)
- project_tesla.png, project_chrome.png, project_remora.png, project_garden.png — demo images used by project items

## Important note: image paths
index.html references images using `assets/project_*.png` (for example `assets/project_tesla.png`), but the images are currently located in the repository root (e.g. `project_tesla.png`). To ensure images load correctly, either:

1. Move the images into an `assets/` folder:
   - Create an `assets/` directory and move the PNGs there, keeping the names intact.
   - e.g. `mkdir assets && git mv project_tesla.png assets/`

2. Or update the paths in `index.html` to point to the root filenames:
   - Replace `assets/project_tesla.png` with `project_tesla.png` (and similarly for the others).

I can prepare and commit one of those fixes if you prefer.

## Customization
- Update copy: Edit `index.html` to change name, tagline, descriptions, email and social links.
- Add or replace projects: Duplicate a `.project-item` block in `index.html` and swap the image, title, description and tags.
- Typography: Fonts are loaded from Google Fonts in the head of `index.html` — swap or adjust as needed.
- Colors and spacing: Tweak CSS variables at the top of `style.css` (e.g., `--accent`, `--bg`, font variables).

## Accessibility & improvements (suggested)
- Add meaningful alt text for images (project images currently have alt text but verify for accuracy).
- Make the interactive custom cursor optional for accessibility or when reduced-motion is requested.
- Add keyboard navigation improvements (nav focus states, skip links).
- Consider adding a proper build pipeline and image optimization for production.

## Contributing
This repository is a static demo — contributions are welcome:
- Fix path inconsistencies (assets vs root)
- Improve responsiveness and accessibility
- Add README, license, or contributor guidelines

If you'd like me to open a PR with the README and/or the assets path fix, tell me which change you want and I will create it.

## License
No LICENSE file detected in the repository. If you want to publish this project publicly, consider adding a license (for example MIT) so others know how they may use your code.

## Credits
Original visual/design content referenced in this project appears to be styled after the Ajibola Adewole-Oyebokun portfolio. This repo contains a static front-end implementation (clone/adaptation) for demonstration/learning. Please ensure you have rights to redistribute or publish any copy of the original visuals.

---

Repository inspected: index.html, style.css, script.js and project images. I generated this README based on those files; next I can commit this README.md to the repository and/or fix the asset paths and open a pull request — tell me which you'd like me to do.
```
