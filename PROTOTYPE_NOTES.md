# NextCampus — static prototype

Open `index.html` in a browser. No setup, build process, dependency installation, API keys or network connection is required for the prototype itself.

## Deploy on GitHub Pages

Upload `index.html`, `css/`, `js/` and this optional documentation file to the root of your existing NextCampus repository. Keep your existing README.md and LICENSE. Under Settings → Pages, choose Deploy from a branch, main, /(root). The seven screens use hash navigation so they can work from a GitHub Pages project path.

## Scope

This prototype contains seven connected screens (including onboarding). Filters, modal dialogs, selection controls, comparison layouts and navigation are frontend-only. Mock test results and the study plan presets are predefined; no scoring engine or AI model is implemented. Example student/tutor identities are fictional. University names and official homepage links are real starting points, while admissions deadlines, eligibility rules, tuition and scholarships are not stored or verified by this prototype. No input is persisted or sent to a service. No backend, database schemas, payment processing, real booking or authentication are included.

## Disclosure

This prototype was created with AI coding assistance using HTML, CSS and JavaScript, with locally authored SVG interface icons. Update the team's README AI disclosure to include all tools actually used. This file is not a replacement for the team's README.

## Version 3 changes

- Formatted and modularized CSS and JavaScript, removing unused Version 1 styles and conflicting responsive rules.
- Added keyboard focus preservation across onboarding, mock examination, and task interactions, plus skip-to-content and mobile workspace navigation.
- Expanded university search to cover names, codes, programs, campus areas, and keywords, and added a separately labeled fictional comparison demonstration.
- Connected onboarding program and duration selections to hardcoded dashboard presets and added in-memory study-task checkboxes.
- Added validation, HTML escaping, and temporary session-only previews for community questions, replies, and tutor session requests.
