# Nakul Chinchole — Portfolio
Run: `npm install` then `npm run dev` (open the printed localhost address). Build: `npm run build` (output in `dist/`).
Contact form: create a free form at formspree.io, copy `.env.example` to `.env`, set `VITE_FORM_ENDPOINT`, and set the same variable on your host. Until set, the form says it is not connected.
Edit all content in `src/data/content.js`.

Certificates: add one object to `src/data/certificates.js` (image in `public/assets/`). Set `credentialUrl` to link to an online verification page instead of opening the image.
Deploy: push to GitHub, import the repo in Vercel (framework: Vite), add `VITE_FORM_ENDPOINT` under Environment Variables, deploy.
