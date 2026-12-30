# Ujjwal Singh — Developer Portfolio

A responsive portfolio built using HTML, CSS and vanilla JavaScript. No framework, dependencies, API keys, database, or build command is needed.

## Run locally

Open `dist/index.html` directly in your browser, or run a local HTTP server from this folder:

```sh
python -m http.server 5500 --directory dist
```

Visit http://localhost:5500. With VS Code, you can also open the dist folder using Live Server.

## Customize

- **dist/profile.js** — edit identity, contact links, summary, education, skills, project descriptions, categories and optional experience/certifications.
- **dist/styles.css** — colors, type, layout, responsive sizing and animations. Edit the light palette in `:root` and dark palette in `:root[data-theme="dark"]`.
- **dist/theme.js** — light/dark mode, initial system preference, and persistent theme selection.
- **dist/index.html** — page layout, navigation, headings and section descriptions.
- **dist/app.js** — project filtering, contact copy action, mobile navigation, and scroll animations.
- **dist/resume.html**, **dist/resume.js**, **dist/resume.css** — resume page, generated using the same profile information with a print/PDF option.

To add a project, duplicate an object in the projects array and change its fields. Set its url to its exact GitHub repository or live source link to show a project link. Empty URLs remain hidden.

To add a headshot, put your image into dist and set photo to the filename in profile.js. To replace the generated resume page with an actual PDF, place the PDF inside dist and set resumeFile to that filename.

To add a certification or experience, use an object like:
```js
{ title: 'Your title', organization: 'Issuer or employer', period: '2026' }
```
Sections with no entries are hidden.

## Before placement

Confirm the information is up to date. Review descriptions, insert exact repository URLs, add verified certificates and experience, and replace the optional résumé with your latest PDF. Do not publish private information or credentials. The sample includes the portfolio owner's résumé email and public developer-profile URLs, but omits the phone number and precise home address.

## Deployment

Upload the contents of dist to any static host. For a Vercel or Netlify project, select a static/Other framework, leave the build command empty, and use dist as the output/publish directory. For GitHub Pages, use a branch containing the contents of dist at its root (or a static Pages workflow). All relative paths work with subdirectory hosting.

The theme button switches between light and dark mode. The initial theme follows your operating-system preference; a manual choice is remembered using localStorage on the same website origin. The resume page shares that preference, but printed/PDF output remains black and white-friendly.

No third-party scripts are required. Animations respect reduced-motion settings.
