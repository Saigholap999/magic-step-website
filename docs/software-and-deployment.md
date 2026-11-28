# Website setup and deployment

The personal portfolio, field guide and engineering notebook are static pages. No build step, package installation or credentials are needed to run the site locally.

## Local preview

From the repository root, run `python -m http.server 8000` and visit <http://localhost:8000/>. The homepage uses only local styles, illustrations, scripts and images. The engineering notebook uses hosted Three.js and Google Fonts; its 3D explorer requires network access and WebGL.

## GitHub Pages

- Repository: <https://github.com/Saigholap999/magic-step-website>
- Publish from branch `master`, folder `/ (root)`.
- Personal portfolio: <https://saigholap999.github.io/magic-step-website/>
- Magic Step field guide: <https://saigholap999.github.io/magic-step-website/field-guide.html>
- Detailed notebook: <https://saigholap999.github.io/magic-step-website/notebook.html>

Changes to the publishing branch appear after GitHub Pages completes deployment. The nested `magic_step_website/` directory is a retained historical mirror, not the fork’s homepage.
