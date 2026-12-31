# Mingjie Xu | Academic & Engineering Homepage

Live site: **https://johnxmj.github.io**

This repository hosts a lightweight, zero-build personal academic and engineering homepage designed for fast editing and long-term maintainability.

## Project Structure

- `index.html`: Semantic English homepage layout with interactive causal intervention schematic (`do(A_t)` vs `P(O_t | A_t)`) and light/dark theme support.
- `site-data.js`: Centralized content configuration (bio, research projects, publications with BibTeX toggle, education, and external links).
- `styles.css`: Theme tokens, typographic scale, and responsive layout rules.
- `app.js`: Hydrates `site-data.js`, handles theme persistence, work filtering, and interactive causal diagram states.
- `.nojekyll`: Serves static assets directly on GitHub Pages without Jekyll preprocessing.

## How to Update Content

Open `site-data.js` and edit `window.SITE_DATA`:

1. **Change email or add Google Scholar / ORCID / CV PDF**:
   Fill in `email`, `scholarUrl`, `orcidUrl`, or `cvUrl` (for example `"cv.pdf"` after placing `cv.pdf` in the root folder). Non-empty links appear automatically.
2. **Add a new research or engineering project**:
   Append an item to `research: [...]` with `category` (`"causal"` or `"modeling"`), `period`, `status`, `title`, `summary`, `methods`, and `links`.
3. **Add a preprint or publication**:
   Append an entry to `publications: [...]`. Once `publications` is non-empty, the placeholder notice automatically switches to a formatted publication list with author highlighting and expandable BibTeX blocks.

After saving changes, commit and push to `main`:

```bash
git add .
git commit -m "Update homepage content"
git push
```
