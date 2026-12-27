# Somesh Pandey — React portfolio

## Run locally

Install Node.js 22.12+ or Node 24. Open this folder in VS Code, open Terminal, then run:

    npm ci --include=dev
    npm run dev

Open the Local URL printed in the terminal. Run npm run lint and npm run build before release. For Vercel or Netlify, select Vite, build with npm run build and serve dist.

## Naya project kaise add karein

Open **src/data/projects.js**. Paste this object just after the opening bracket in export const projects = [ to show it first. Replace the example text and links.

```js
{
  title: "My Project",
  type: "Full stack",
  description: "One sentence explaining what a user can do.",
  detail: "Explain your implementation and one technical decision.",
  tech: ["React", "Node.js"],
  repo: "https://github.com/your-name/your-project",
  live: "https://your-project.example",
  image: "/projects/my-project.webp",
},
```

- Save the image inside public/projects/my-project.webp. A wide image, around 1400 x 960, works best.
- No image? Remove the image line and the site generates a cover automatically.
- Remove repo or live if unavailable. Buttons appear inside project details only when their URLs are set.
- For SkillSync AI, add repo and live when you have verified links.
- Keep titles unique. The list order is the display order. Check your changes locally, then rebuild and redeploy to update a hosted copy.

## Customize

- src/App.jsx contains the introduction, links, email, skills and education.
- src/style.css contains colors, spacing and mobile layouts.
- public/mark.svg is the logo. index.html contains metadata.
- dist is a production build. Edit src and rebuild instead of editing dist.

## Portfolio assets and deployment

The headshot is public/somesh.png. The downloadable résumé is public/Somesh-Pandey-Resume.pdf.
To update the internship, edit the introduction and Experience in src/App.jsx and replace the PDF.
The carousel advances every 6.5 seconds while visible. Selecting a project pauses motion. Press Play to resume.

On Windows, extract into a new folder first. Do not merge an old React project or copy node_modules.
Use Node 22.12+ or Node 24. Open the folder containing package.json in PowerShell:

    npm ci --include=dev
    npm run dev

For an existing Vercel deployment, use the Vite preset, npm run build and output directory dist. Preserve your original Git history and review changes before pushing. The included dist directory is ready for static hosting at a domain root.
