# UMass Robotics Club Website

A minimal, single-page website for the UMass Robotics Club, built with HTML, CSS, and vanilla JavaScript. No build tools or dependencies required.

## Preview locally

Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a GitHub repository (e.g. `umass-robotics-site`).
2. Upload the **contents** of this folder to the repository's `main` branch.
3. Go to **Settings → Pages → Build and deployment**.
4. Choose **Deploy from a branch**, `main`, `/ (root)`, then Save.
5. GitHub will show your published website URL after deployment.

Section links work with `#about`, `#projects`, `#partners`, and `#join`.

## Before public launch

- Replace the placeholder project graphics with actual robot/team photos. Update the `.project-visual` content in `index.html` and adjust `styles.css` accordingly.
- Replace the general UMass Engage URL with the club's specific verified membership page or form.
- Add verified meeting times, location, contact email, and social links to the Join section.
- Add sponsor logos when authorized.
- Confirm the Research Team description with the club.

## Brand

Brand colors: orange `#FF7431`, charcoal `#333333`, light gray `#EFEFEF`, dark orange `#B05000`. Open Sans Extra Bold for headings and Open Sans Regular for body text. Source assets are included under `assets/logos/` in both PNG and SVG formats. The site uses PNG logos where necessary to preserve the exact appearance of the supplied Agency FB-based wordmarks on computers without that font.


## Version 2 notes
- Three research projects: ShoeMass, R.O.V.E.R., W.O.B.B.L. Replace placeholders with project photography when available.
- Sponsor button opens a draft email. Confirm the club contact address `umr-rso@umass.edu` before publishing (the supplied address had two @ symbols).
- Join form opens the visitor's email client; it does not send or store submissions. A hosted form endpoint is required for direct submission.
