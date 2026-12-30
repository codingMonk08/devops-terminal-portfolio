# `shankar@devops:~` — Structured DevOps Terminal Portfolio

A retro-modern Linux/macOS terminal portfolio for **Shankar Deshpande** (DevOps & Cloud Engineer, Pune, MH — 4+ years at TCS). Built with **Vite**, **Vanilla ES Modules**, and modular **CSS Custom Properties**, featuring an IDE/tmux-inspired Explorer sidebar, 3 view modes, 5 themes, interactive CLI navigation, and declarative `projects.yaml` support.

---

## Highlights & Features

- **3 Seamless View Modes**
  - **Workspace (`workspace`)**: Clean, focused single-pane navigation driven by the left Explorer sidebar or CLI prompt.
  - **CLI Log (`stream`)**: Classic scrolling terminal session with echoed command history.
  - **Readable (`gui`)**: Recruiter-friendly stacked layout displaying all sections at once.
- **Persistent File Explorer & Mobile Tabs**: Browse structured sections (`about.md`, `neofetch.sys`, `skills.json`, `projects/`, `projects.yaml`, `experience.log`, `cluster.k8s`, `contact.sh`, `hire-me.sh`).
- **5 Built-in Color Themes**: Switch live via dropdown or `theme <name>` between **Dracula**, **Catppuccin**, **Amber CRT**, **Matrix**, and **Light** (persisted in `localStorage`).
- **Polished Shell Input UX**:
  - Inline ghost-text **Tab** / **Right Arrow** autocomplete
  - Command history with **↑** / **↓** arrows
  - **Levenshtein fuzzy typo suggestions** for mistyped commands
  - **Ctrl+L / Cmd+L** quick viewport reset
- **Interactive Window Chrome**: Working **Minimize** (collapses to a floating dock pill), **Maximize** (full-screen toggle), and **Close** (shows a `SESSION HALTED` screen with a **Reboot Terminal** button).
- **Live Filtering & Downloads**:
  - `$ grep -i` real-time skill filtering with click-to-copy chips
  - Categorized TCS experience filters (*All*, *CI/CD & GitOps*, *K8s & IaC*, *Observability & SRE*, *Security & FinOps*)
  - Line-numbered `projects.yaml` viewer with 1-click Copy & Download
  - Instant `Shankar_Deshpande_Resume.md` download

---

## Supported CLI Commands

| Command | Description |
| :--- | :--- |
| `about` / `whoami` | Open `about.md` — DevOps profile overview & quick directory |
| `neofetch` | Open `neofetch.sys` — ASCII system summary & core stack card |
| `skills` | Open `skills.json` — 8 DevOps & Cloud skill categories with live `grep -i` filter |
| `projects` | Open `projects/` — 4 featured DevOps architecture showcases |
| `projects --open <id>` | Inspect a specific project (`cicd`, `k8s`, `cloud`, or `obs`) |
| `cat projects.yaml` | Open `projects.yaml` — line-numbered YAML manifest (copy & download) |
| `experience` | Open `experience.log` — filterable TCS Pune engineering highlights |
| `kubectl get pods` | Open `cluster.k8s` — simulated `devops-prod` workload status table |
| `contact` | Open `contact.sh` — GitHub, LinkedIn & validated message form |
| `resume` | Download `Shankar_Deshpande_Resume.md` |
| `theme <name>` | Switch theme (`dracula`, `catppuccin`, `amber`, `matrix`, `light`) |
| `workspace` / `stream` / `gui` | Switch between Workspace, CLI Log, and Readable views |
| `sudo hire-me` | Run the automated hiring handshake sequence |
| `ls` | Display clickable directory listing |
| `help` | Show full interactive command reference |
| `clear` | Reset viewport to `about.md` |

---

## Featured DevOps Projects

1. **01 / Delivery automation — CI/CD Pipeline Automation**
   - Flow: `SOURCE → BUILD & TEST → QUALITY GATE → DEPLOY`
   - Stack: `Jenkins`, `Git`, `GitHub Actions`, `SonarQube`
2. **02 / Container orchestration — Containerization & Kubernetes**
   - Flow: `◈ IMAGE → ⎈ CLUSTER → ▣ SERVICE`
   - Stack: `Docker`, `Kubernetes / EKS`, `Helm`, `Argo CD`
3. **03 / Cloud engineering — AWS & Azure Cloud Infrastructure**
   - Flow: `☁ COMPUTE · ◇ NETWORK · ▤ STORAGE`
   - Stack: `AWS EC2 / EKS`, `VPC / IAM`, `S3 / RDS`, `Azure`
4. **04 / Observability — Monitoring & Log Visibility**
   - Flow: `● METRICS · LOGS · ALERTS — HEALTHY`
   - Stack: `Prometheus`, `Grafana`, `ELK / OpenSearch`, `CloudWatch`

---

## Technical Skills Covered

- **Cloud Platforms:** AWS (EC2, S3, VPC, IAM, RDS, EKS, Lambda, CloudWatch), Microsoft Azure (VMs, Blob Storage, VNet, Entra ID/IAM, AKS, Azure Functions, Azure Monitor, Azure DevOps)
- **Containerization & Orchestration:** Docker, Kubernetes, Helm
- **CI/CD & Automation:** Jenkins, GitHub Actions, GitLab CI, ArgoCD
- **Infrastructure as Code (IaC) & Config Management:** Terraform, Ansible
- **Version Control & Scripting:** Git, GitHub, Bash, Python, YAML
- **Monitoring & Logging:** Prometheus, Grafana, ELK Stack (Elasticsearch, Logstash, Kibana), CloudWatch
- **Networking & Security:** VPC, Load Balancers, DNS, SSL/TLS, IAM, Secrets Management, Vulnerability Scanning
- **Methodologies & Tools:** Agile/Scrum, Jira, Linux Administration, Incident Management, Site Reliability Engineering (SRE)

---

## Project Folder Structure

~~~text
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
│   │   └── utils.js              # Escaping, clipboard, download & Levenshtein fuzzy matching
│   └── styles/
│       ├── themes.css            # Dracula, Catppuccin, Amber CRT, Matrix & Light CSS tokens
│       └── main.css              # Layout, sidebar explorer, components, dock & responsive rules
├── index.html                    # Semantic HTML entry shell
├── netlify.toml                  # Netlify deploy config
├── package.json                  # Vite scripts & dependencies
├── README.md                     # Project documentation
├── vercel.json                   # Vercel deploy config
├── vite.config.js                # Vite build config (relative base path)
└── .gitignore
~~~

---

## Getting Started Locally

### Prerequisites

- **Node.js** `v18+` (recommended `v20 LTS`)
- **npm** `v9+`

### Installation & Development

~~~bash
# 1. Enter the project folder
cd shankar-terminal-portfolio

# 2. Install Vite dependencies
npm install

# 3. Start local development server with Hot Module Replacement
npm run dev
~~~

### Production Build & Preview

~~~bash
# Build optimized static bundle into dist/
npm run build

# Preview the production build locally
npm run preview
~~~

---

## Customization

- **Profile, Social Links, Skills, Projects & Experience:** Edit `src/data/portfolioConfig.js`.
  - Update `PORTFOLIO_CONFIG.socials.github` and `PORTFOLIO_CONFIG.socials.linkedin` with your live profile URLs.
- **Standalone YAML Endpoint:** Keep `public/projects.yaml` synced with `PROJECTS_YAML` in `src/data/portfolioConfig.js` so `/projects.yaml` is directly accessible on your deployed domain.
- **Color Palettes & CRT Scanlines:** Customize theme variables in `src/styles/themes.css` (`--green`, `--cyan`, `--accent`, `--scanline-alpha`, etc.).

---

## Deployment

This project ships with ready-to-use configurations for three major static hosts:

### 1. GitHub Pages (Automated via GitHub Actions)

1. Push the `shankar-terminal-portfolio/` repository to GitHub on the `main` branch.
2. Open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` automatically installs, builds (`dist/`), and deploys on every push to `main`.

### 2. Vercel

1. Import your GitHub repository in the Vercel dashboard (or run `npx vercel`).
2. `vercel.json` automatically configures the Vite build (`npm run build` → `dist`), security headers, and `text/yaml` content type for `/projects.yaml`.

### 3. Netlify

1. Connect your repository in Netlify (or drag-and-drop `dist/` after running `npm run build`).
2. `netlify.toml` automatically sets the build command, publish directory (`dist`), and HTTP headers.