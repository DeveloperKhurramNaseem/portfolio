# Personal Portfolio

A static portfolio site — plain HTML, CSS, and JS, no build step required.

## Files
- `index.html` — page structure and content
- `style.css` — all styling (colors, type, layout)
- `script.js` — hero typing effect, mobile nav toggle, contact form handling
- `resume.pdf` — **add your own resume here** with this exact filename so the "Résumé ↓" button works (or remove that button from `index.html` if you don't want it)

## Before you deploy: personalize it
Open `index.html` and replace the placeholder content:
- Your name (currently "Alex Morgan") — appears in `<title>`, the hero heading text in `script.js`, the footer, and contact email/handles
- The hero typing line — edit the `full` variable near the top of `script.js`
- About section text
- Project cards — swap in your real projects, links, and tech stacks
- Skills/chips — adjust to your actual stack
- Contact links — update the email, GitHub, and LinkedIn URLs
- Add a real `resume.pdf` file in this folder

The contact form currently just shows a placeholder message on submit — it's not wired to send anywhere yet. To make it functional, either:
- Use a form service like Formspree or Web3Forms (just point the form's `action` at their endpoint), or
- Add a Vercel serverless function under `/api` if you want full control

## Local preview
Just open `index.html` in a browser, or run a simple local server:
```
python3 -m http.server 8080
```
then visit `http://localhost:8080`.

## Deploying
See the deployment walkthrough provided alongside this project for the full GitHub → Vercel → custom domain steps.
