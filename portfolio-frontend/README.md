# portfolio-frontend

A personal portfolio frontend built with React + Vite and TypeScript. This repository contains the client-side application for the portfolio.

Live demo: https://portfolio-frontend-nine-gray.vercel.app/

---

## Table of contents
- About
- Demo
- Screenshots
- Tech stack
- Features
- Prerequisites
- Quick start
- Environment variables
- .env.example
- Scripts
- Project structure (typical)
- Deployment
- Security
- Contributing
- Author
- License

## About
This is the frontend for a portfolio project created with React + Vite, using TypeScript. It focuses on performance, accessibility, and modern tooling.

## Demo
https://portfolio-frontend-nine-gray.vercel.app/

## Screenshots

### Home
<img width="1903" height="863" alt="Screenshot 2025-12-08 092511" src="https://github.com/user-attachments/assets/0b974a44-b545-4ba2-b280-304d08637a40" />


### Featured Projects
<img width="1872" height="857" alt="Screenshot 2025-12-08 092733" src="https://github.com/user-attachments/assets/a86ca4e5-e0b2-4fc0-bbc2-d9eeb07f6945" />


### Skills
<img width="1881" height="834" alt="Screenshot 2025-12-08 110651" src="https://github.com/user-attachments/assets/d4368f7e-ddbe-45ff-bdb5-ad48cd7f22d5" />


### Contact
<img width="1834" height="850" alt="Screenshot 2025-12-08 110718" src="https://github.com/user-attachments/assets/9810100e-241c-4a84-b420-148b42b4b967" />


## Tech stack
- React + TypeScript
- Vite
- CSS
- npm

Language composition: ~98% TypeScript, ~1% CSS

## Features
- Responsive portfolio UI
- Sections for projects, experience, contact, and more
- Ready to connect to a backend API (JWT-based auth, MongoDB for data)

## Prerequisites
- Node.js (LTS recommended, e.g., 16+ or 18+)
- npm

## Quick start
1. Clone the repository

   ```bash
   git clone https://github.com/kavin-2-5/portfolio-frontend.git
   ```

2. Change into the project directory

   ```bash
   cd portfolio-frontend
   ```

3. Install dependencies

   ```bash
   npm install
   ```

4. Add environment variables (see below)
5. Start development server

   ```bash
   npm run dev
   ```

6. Open the URL Vite prints (typically http://localhost:5173) in your browser

## Environment variables
Create a .env file at the project root (do NOT commit this file). The frontend/project expects or may use the following environment variables in deployments or when communicating with a backend: 

- PORT — port to run the dev server (example: 5000). Note: Vite uses its own dev server port; include only if your setup needs it.
- FRONTEND_URL — public URL for the frontend (example: https://portfolio-frontend-nine-gray.vercel.app/).
- JWT_SECRET — backend-only secret for signing JWTs (keep only on the backend).
- JWT_EXPIRES_IN — token expiry used by backend (e.g., 1h).
- MONGODB_URI — backend-only value (DO NOT expose real DB URIs in the frontend).

Important: Never commit secrets (JWT_SECRET, MONGODB_URI, DB credentials) into this repository. Keep them in your backend environment or deployment provider (Vercel, Netlify, etc.).

## .env.example
This repository includes an example that shows the required variables without real credentials. Add a file named `.env.example` (or use the content below) and do NOT include real secrets: 

```
PORT=5000
FRONTEND_URL=https://portfolio-frontend-nine-gray.vercel.app/
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=1h
# MONGODB_URI should be configured on the backend environment, NOT in frontend code
MONGODB_URI=your_mongodb_uri_here
```

## Scripts
Common npm scripts (confirm in package.json):
- npm run dev — start Vite development server
- npm run build — build production assets
- npm run preview — locally preview production build
- npm run lint — lint code (if configured)
- npm run test — run tests (if configured)

Check package.json for exact scripts and adjust if different.

## Project structure (typical)
- public/ — static assets
- src/
  - components/ — React components
  - pages/ — page-level components
  - assets/ — images, icons, etc.
  - styles/ — global CSS
  - main.tsx — app entry
  - App.tsx
- index.html
- vite.config.ts
- package.json
- tsconfig.json

(Adjust to match the repository layout if needed.)

## Deployment
This project deploys well to Vercel (used for the demo). Typical steps:
1. Connect your GitHub repository to Vercel.
2. Set environment variables in the Vercel dashboard (FRONTEND_URL and any API endpoint variables).
3. Set the build command (default for Vite): npm run build
4. Set the output directory: dist
5. Deploy

Live site: https://portfolio-frontend-nine-gray.vercel.app/

## Security
- Do not commit .env or any files containing secrets.
- The MONGODB_URI and JWT_SECRET values are sensitive. Replace with placeholders in examples and keep real values only on backend environment configuration.
- If secrets were accidentally committed, rotate them immediately and remove them from git history (tools: git filter-repo or BFG Repo-Cleaner).

## Contributing
Contributions are welcome. Open an issue to discuss changes or submit a pull request. Please avoid including secrets or credentials in PRs.

## Author
(GitHub: kavin-2-5)

## License
No license specified. All rights reserved by the repository owner unless otherwise indicated.

---
