# M Khuram Naseem — Portfolio

Static portfolio site (HTML/CSS/JS, no build step) built from your resume and project list.

## Files
- `index.html` — page structure and content
- `style.css` — all styling
- `script.js` — hero typing effect, mobile nav, contact form handling
- `resume.pdf` — your actual resume, already wired to the "Résumé ↓" button

## Content included
- About section using your own description
- Experience: Logiqon (Senior Flutter Developer) and CAS (Android Dev Intern → Flutter Developer)
- 7 shipped apps with real Play Store / App Store links: AddMee/HelpMee, Shopeedo Eats, Shopeedo Seller, Shopeedo Rider, Caterbid, GuapLink, CAS Elms
- Skills grouped exactly as on your resume: mobile & app dev, state management, backend & integrations, payments & security, tooling, education
- Contact section with your real email, phone, and LinkedIn

## Things worth double-checking before you publish
- GuapLink and Shopeedo Rider only had Play Store links in what you sent — add App Store links in `index.html` if those exist too
- Caterbid's project description in the original list didn't restate the marketplace details you gave Logiqon-side, so I pulled that copy from your resume — skim it to make sure it still matches the current app
- The contact form is currently a placeholder (no backend). Wire it to a service like Formspree or a Vercel serverless function if you want to actually receive messages through it

## Local preview
Open `index.html` directly in a browser, or run:
```
python3 -m http.server 8080
```
and visit `http://localhost:8080`.
