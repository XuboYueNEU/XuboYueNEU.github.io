# Causalytics — Xubo Yue academic website

Static, responsive website for GitHub Pages. No build tools required.

## Pages
- `index.html` — Home and interactive news archive
- `research.html` — Seven directions and locally bundled illustrations
- `publications.html` — 20 papers, searchable and tagged by up to seven research topics
- `people.html` — PI, current students, visiting student, previously mentored M.S. students
- `teaching.html` — Philosophy, courses, teaching scores and student comments
- `awards.html` — Full honors and student achievements

## Publishing to GitHub Pages (XuboYueNEU)

This package is prepared for a **new** public repository named exactly
`XuboYueNEU.github.io` under the GitHub account `XuboYueNEU`.
The separate existing `yue.github.io` repository is not part of this deployment.

1. Visit https://github.com/new and select the `XuboYueNEU` owner. Name the repository **XuboYueNEU.github.io**. Set **Public**, leave **Add a README file** unchecked, and click **Create repository**.
2. Extract `Causalytics_GitHub_Pages_Ready.zip` on your computer. On the empty repository page, click **uploading an existing file** (or **Add file → Upload files**), then upload the *contents* of the extracted folder at the root: `index.html`, the other HTML pages, `style.css`, `script.js`, and the `assets` folder. Do not upload the ZIP itself or nest the website in an extra directory. Commit changes to `main`.
3. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, branch **main**, directory **/(root)**; click **Save**.
4. After GitHub reports a successful deployment, visit **https://xuboyueneu.github.io/**.

This is a no-build static site. The `.nojekyll` file tells GitHub Pages to serve it directly without Jekyll processing.

## Assets and remaining maintenance items
- Photos of **Jianhong Chen** and **Shenghan Gao** are included locally under `assets/people/`.
- The faculty photo (Home and People) still points to the public Northeastern University image URL. Xiaofeng Xiao’s photo points to his public personal website. Both URLs were reachable during review, but are external dependencies; if either source changes, replace the respective image URL with a local portrait.
- Research illustrations are stored locally under `assets/research/`.
- Publications were cross-checked against the supplied CV and selected publisher/arXiv pages during the November 2026 review. Publication lists and ongoing paper statuses should be reviewed periodically.
- `style.css` controls layout and typography; `script.js` handles the responsive navigation, year-based news selection, paper topic filters, and search.
- GitHub Pages hosts content publicly, so do not add confidential files.

## Version 15 review changes
- Matched the journal publication year of *Self-Scalable Tanh (Stan)* to 2023 (the original 2022 date corresponds to its preprint).
- Added the LMT paper to research topic 04 (Agentic AI & LLMs) because its methodology explicitly uses LLM-derived causal information.
- Fixed minor 320 px-wide mobile header overflow.
- Preserved the approved page content, all seven figures, and both newly supplied student portraits.
