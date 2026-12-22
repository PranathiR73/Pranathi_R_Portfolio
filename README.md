# Pranathi R: portfolio
React 18 + Vite, plain CSS.

## Structure
    index.html          SEO tags, fonts
    vite.config.js
    public/             resume PDF (replace to update)
    src/main.jsx        entry
    src/App.jsx         page sections
    src/components.jsx  Navbar, Section, ProjectCard, Tags, links
    src/data.js         all text content (edit here)
    src/styles.css      theme and responsive rules

## Run locally (Node 20+)
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/
    npm run preview

## Deploy
Push this folder to a GitHub repository.
- Vercel: Add New Project, import the repo, preset Vite, Deploy.
- Netlify: Add new site, import the repo, build `npm run build`, publish `dist`.
  Or run the build and drag `dist` onto Netlify Drop.

No contact form is included because no form service is configured; the email button uses mailto.
