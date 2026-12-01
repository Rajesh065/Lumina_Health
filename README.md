# Lumina Health — AI-Powered Digital Health Platform

Modern telemedicine & clinical workflow demo.

## Tech
Next.js 16 • React 19 • TypeScript • Tailwind CSS 4

## Setup (important for styles)

```bash
cd lumina-health
npm install
# If styles still missing:
npm install @tailwindcss/postcss postcss --save-dev
npm run dev
```

Then open http://localhost:3000

**If the page looks unstyled (plain text, blue links):**
1. Stop the dev server (Ctrl+C)
2. Run `npm install @tailwindcss/postcss postcss --save-dev`
3. Make sure `postcss.config.mjs` exists in the project root
4. Restart with `npm run dev`
5. Hard refresh the browser (Ctrl+Shift+R)

## Features
- Landing page
- Clinician login (demo credentials pre-filled)
- Dashboard, Patients, Appointments, Records, Medications
- AI Clinical Advisor (chat)
- Reports, Settings, Profile
- Working navigation and interactive elements

## Demo login
Email: dr.sarah.chen@lumina.health  
Password: demo1234
