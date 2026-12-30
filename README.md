# Shankar Deshpande — Structured DevOps Terminal Portfolio

A structured, retro-modern Linux/macOS terminal portfolio with a persistent Explorer sidebar, 3 view modes (**Workspace**, **CLI Log**, **Readable**), 5 themes (**Dracula**, **Catppuccin**, **Amber CRT**, **Matrix**, **Light**), autocomplete, fuzzy command suggestions, and declarative `projects.yaml` support.

## Folder Structure

```text
shankar-terminal-portfolio/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml      # GitHub Pages automated CI/CD deploy
├── public/
│   └── projects.yaml             # Standalone YAML manifest served at /projects.yaml
├── src/
│   ├── data/
│   │   └── portfolioConfig.js    # Centralized profile, skills, projects, experience & commands
│   ├── js/
│   │   ├── main.js               # App state, command router, view modes, window controls & CLI
│   │   ├── templates.js          # Structured HTML templates for all terminal sections
│   │   └── utils.js              # Escaping, clipboard, download, Levenshtein fuzzy matching
│   └── styles/
│       ├── themes.css            # Dracula, Catppuccin, Amber CRT, Matrix & Light CSS tokens
│       └── main.css              # Layout, sidebar explorer, components, dock & responsive rules
├── index.html                    # Semantic HTML entry shell
├── netlify.toml                  # Netlify deploy config
├── package.json                  # Vite scripts & dependencies
├── vercel.json                   # Vercel deploy config
├── vite.config.js                # Vite build config
└── .gitignore
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally with hot reload:
   ```bash
   npm run dev
   ```
3. Build for production (outputs to `dist/`):
   ```bash
   npm run build
   ```
4. Preview production build locally:
   ```bash
   npm run preview
   ```

## Customization

- Update profile details, socials, skills, projects, or experience inside **`src/data/portfolioConfig.js`**.
- Adjust color palettes in **`src/styles/themes.css`**.
- Edit `public/projects.yaml` to keep the hosted `/projects.yaml` endpoint in sync.
# devops-terminal-portfolio
