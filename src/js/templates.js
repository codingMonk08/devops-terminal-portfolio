import { PORTFOLIO_CONFIG, PROJECTS_YAML } from '../data/portfolioConfig.js';
import { esc } from './utils.js';

export const Templates = {
  about() {
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
            <span class="ansi-badge">PROFILE // OVERVIEW</span>
            <span class="c-muted" style="font-size:11.5px;">${esc(PORTFOLIO_CONFIG.location)}</span>
          </div>
          <h1 class="hero-name">${esc(PORTFOLIO_CONFIG.name)}<span class="cursor-block" aria-hidden="true"></span></h1>
          <div class="c-cyan" style="font-size:13px; margin-top:4px; font-weight:600;">
            ${esc(PORTFOLIO_CONFIG.role)} · ${esc(PORTFOLIO_CONFIG.years)} (${esc(PORTFOLIO_CONFIG.company)})
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="pill-btn active" data-run="projects">View Projects →</button>
          <button type="button" class="pill-btn" data-dl-resume="1">Download .md</button>
        </div>
      </div>

      <p class="c-muted" style="font-size:12.8px; line-height:1.7; max-width:82ch;">
        ${esc(PORTFOLIO_CONFIG.overview)}
      </p>

      <div class="metrics-grid">
        <div class="metric-box">
          <span class="metric-label">Experience</span>
          <span class="metric-val c-green">4+ Years · TCS Pune</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Cloud Platforms</span>
          <span class="metric-val c-cyan">AWS &amp; Microsoft Azure</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Orchestration &amp; IaC</span>
          <span class="metric-val c-accent">K8s · Helm · Terraform</span>
        </div>
        <div class="metric-box">
          <span class="metric-label">Delivery &amp; SRE</span>
          <span class="metric-val c-amber">CI/CD · ArgoCD · ELK</span>
        </div>
      </div>

      <table class="spec-table" aria-label="Quick directory index">
        <thead>
          <tr>
            <th>Section</th>
            <th>Command</th>
            <th>Contents</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="c-green fw-bold">Skills Matrix</td>
            <td><button type="button" class="cmd-link" data-run="skills">skills</button></td>
            <td class="c-muted">8 DevOps &amp; Cloud domains with live grep search</td>
          </tr>
          <tr>
            <td class="c-green fw-bold">Featured Projects</td>
            <td><button type="button" class="cmd-link" data-run="projects">projects</button></td>
            <td class="c-muted">4 architecture showcases + <button type="button" class="cmd-link" data-run="cat projects.yaml">projects.yaml</button></td>
          </tr>
          <tr>
            <td class="c-green fw-bold">Experience Log</td>
            <td><button type="button" class="cmd-link" data-run="experience">experience</button></td>
            <td class="c-muted">11 categorized engineering impact highlights at TCS</td>
          </tr>
          <tr>
            <td class="c-green fw-bold">Connect</td>
            <td><button type="button" class="cmd-link" data-run="contact">contact</button></td>
            <td class="c-muted">GitHub, LinkedIn &amp; validated message handler</td>
          </tr>
        </tbody>
      </table>
    </div>`;
  },

  neofetch() {
    const curTheme = document.documentElement.getAttribute('data-theme');
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">System Overview</h2>
          <div class="section-sub">neofetch.sys // Runtime stack &amp; environment profile</div>
        </div>
        <span class="ansi-badge cyan">${esc(curTheme)}</span>
      </div>
      <div class="neofetch">
        <pre class="ascii-logo">      .-/+oossssoo+/-.
   .:+ssssssssssssssss+:.
  -+ssssssyshhhysssssss+-
 .ossssyyh  ⎈   hyysssso.
 /sssssyh  EKS   hysssss/
 :sssssyh  AWS   hysssss:
 .ossssyyh  K8S  hysssso.
  -+ssssssyshhhysssssss+-
   .:+ssssssssssssssss+:.
      .-/+oossssoo+/-.</pre>
        <div style="display:flex; flex-direction:column; gap:4px; font-size:12.5px;">
          <div class="c-green fw-bold">shankar@devops</div>
          <div class="c-muted">───────────────────────────────</div>
          <div><span class="c-accent fw-bold">Role:</span> ${esc(PORTFOLIO_CONFIG.role)}</div>
          <div><span class="c-accent fw-bold">Experience:</span> ${esc(PORTFOLIO_CONFIG.years)} (${esc(PORTFOLIO_CONFIG.company)})</div>
          <div><span class="c-accent fw-bold">Location:</span> ${esc(PORTFOLIO_CONFIG.location)}</div>
          <div><span class="c-accent fw-bold">Cloud:</span> AWS &amp; Microsoft Azure</div>
          <div><span class="c-accent fw-bold">Containers:</span> Docker, Kubernetes, Helm</div>
          <div><span class="c-accent fw-bold">CI/CD:</span> Jenkins, GitHub Actions, GitLab CI, ArgoCD</div>
          <div><span class="c-accent fw-bold">IaC:</span> Terraform, Ansible</div>
          <div><span class="c-accent fw-bold">Scripting:</span> Git, Bash, Python, YAML</div>
          <div><span class="c-accent fw-bold">Observability:</span> Prometheus, Grafana, ELK, CloudWatch</div>
          <div><span class="c-accent fw-bold">Catalog:</span> <button type="button" class="cmd-link" data-run="cat projects.yaml">projects.yaml (4 items)</button></div>
          <div class="palette-row">
            <span class="swatch" style="background:var(--red)"></span>
            <span class="swatch" style="background:var(--green)"></span>
            <span class="swatch" style="background:var(--amber)"></span>
            <span class="swatch" style="background:var(--cyan)"></span>
            <span class="swatch" style="background:var(--accent)"></span>
            <span class="swatch" style="background:var(--pink)"></span>
          </div>
        </div>
      </div>
    </div>`;
  },

  skills() {
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">DevOps &amp; Cloud Skills</h2>
          <div class="section-sub">skills.json // 8 structured capability groups · click any chip to copy</div>
        </div>
        <span class="ansi-badge" data-skills-count="1">8 categories</span>
      </div>
      <div class="grep-bar">
        <span class="c-green fw-bold">$ grep -i</span>
        <input type="text" class="grep-input" data-skills-grep="1" placeholder="Filter skills (aws, kubernetes, terraform, python, prometheus)..." />
      </div>
      <div class="skills-grid">
        ${PORTFOLIO_CONFIG.skills.map((s, idx) => `
          <div class="skill-card" data-cat="${esc(s.category)}">
            <div class="skill-card-head">
              <span class="skill-card-title">${String(idx + 1).padStart(2, '0')} // ${esc(s.category)}</span>
              <span class="c-muted" style="font-size:10.5px;">${s.items.length}</span>
            </div>
            <div class="tag-wrap">
              ${s.items.map((item) => `
                <button type="button" class="skill-chip" data-copy-text="${esc(item)}" title="Click to copy">${esc(item)}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  },

  projects() {
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">Featured Projects</h2>
          <div class="section-sub">projects/ // 4 production-oriented DevOps &amp; Cloud engineering patterns</div>
        </div>
        <button type="button" class="pill-btn" data-run="cat projects.yaml">≡ cat projects.yaml</button>
      </div>
      <div class="projects-grid">
        ${PORTFOLIO_CONFIG.projects.map((p) => `
          <article class="project-card">
            <div style="display:flex; flex-direction:column; gap:8px;">
              <div class="project-eyebrow">${esc(p.eyebrow)}</div>
              <h3 class="project-title">${esc(p.name)}</h3>
              <div class="flow-banner">${esc(p.flow)}</div>
              <p class="project-desc">${esc(p.description)}</p>
            </div>
            <div class="project-foot">
              <div class="tag-wrap">${p.tags.map((t) => `<span class="tag-static">${esc(t)}</span>`).join('')}</div>
              <button type="button" class="cmd-link" style="font-size:11.5px; font-weight:600;" data-run="projects --open ${esc(p.id)}">Inspect →</button>
            </div>
          </article>
        `).join('')}
      </div>
    </div>`;
  },

  projectDetail(p) {
    return `<div class="section-card" style="border-color:var(--green);">
      <div class="section-head">
        <div>
          <div class="project-eyebrow">${esc(p.eyebrow)}</div>
          <h2 class="section-title" style="margin-top:2px;">${esc(p.name)}</h2>
        </div>
        <button type="button" class="pill-btn" data-run="projects">← All Projects</button>
      </div>
      <div class="flow-banner">${esc(p.flow)}</div>
      <p style="font-size:12.8px; color:var(--text);">${esc(p.description)}</p>
      <div>
        <div class="metric-label" style="margin-bottom:8px;">Architecture Highlights</div>
        <ul class="exp-list">
          ${p.highlights.map((h, i) => `
            <li class="exp-item" style="grid-template-columns: 32px 1fr;">
              <span class="exp-idx">0${i + 1}</span>
              <span>${esc(h)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="project-foot">
        <div class="tag-wrap">${p.tags.map((t) => `<span class="tag-static">${esc(t)}</span>`).join('')}</div>
        <button type="button" class="pill-btn" data-run="cat projects.yaml">View in projects.yaml</button>
      </div>
    </div>`;
  },

  yaml() {
    const lines = PROJECTS_YAML.split('\n');
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">projects.yaml</h2>
          <div class="section-sub">Declarative DevOps ProjectCatalog manifest (${lines.length} lines)</div>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="pill-btn" data-copy-yaml="1">Copy YAML</button>
          <button type="button" class="pill-btn active" data-dl-yaml="1">Download .yaml</button>
        </div>
      </div>
      <div class="code-viewer">
        <div class="code-toolbar">
          <span><span class="ansi-badge cyan">YAML</span> <span class="c-muted" style="margin-left:6px;">apiVersion: devops.portfolio/v1</span></span>
          <span class="c-muted">UTF-8</span>
        </div>
        <div class="code-lines">
          ${lines.map((ln, idx) => `
            <div class="code-line">
              <span class="line-num">${idx + 1}</span>
              <span class="line-text">${esc(ln)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>`;
  },

  experience() {
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">System Engineer — DevOps Engineer</h2>
          <div class="section-sub c-green">${esc(PORTFOLIO_CONFIG.company)}</div>
        </div>
        <span class="ansi-badge cyan">${esc(PORTFOLIO_CONFIG.period)}</span>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:6px;" role="group" aria-label="Filter experience by focus">
        <button type="button" class="pill-btn active" data-exp-filter="all">All (11)</button>
        <button type="button" class="pill-btn" data-exp-filter="cicd">CI/CD &amp; GitOps</button>
        <button type="button" class="pill-btn" data-exp-filter="k8s">K8s &amp; IaC</button>
        <button type="button" class="pill-btn" data-exp-filter="obs">Observability &amp; SRE</button>
        <button type="button" class="pill-btn" data-exp-filter="sec">Security &amp; FinOps</button>
      </div>

      <ul class="exp-list">
        ${PORTFOLIO_CONFIG.experience.map((e, idx) => `
          <li class="exp-item" data-exp-tag="${esc(e.tag)}">
            <span class="exp-idx">${String(idx + 1).padStart(2, '0')}</span>
            <span class="exp-cat">${esc(e.label)}</span>
            <span>${esc(e.text)}</span>
          </li>
        `).join('')}
      </ul>
    </div>`;
  },

  kubectl() {
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">Cluster Workloads</h2>
          <div class="section-sub">cluster.k8s // namespace: devops-prod</div>
        </div>
        <span class="ansi-badge">● 4/4 HEALTHY</span>
      </div>
      <table class="spec-table">
        <thead>
          <tr>
            <th>Pod Name</th>
            <th>Ready</th>
            <th>Status</th>
            <th>Restarts</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="c-cyan">cicd-jenkins-runner-7d9f6c-x8q2p</td>
            <td>1/1</td>
            <td class="c-green fw-bold">Running</td>
            <td>0</td>
            <td class="c-muted">42d</td>
          </tr>
          <tr>
            <td class="c-cyan">argocd-app-controller-6b8c4-m4v9t</td>
            <td>1/1</td>
            <td class="c-green fw-bold">Running</td>
            <td>0</td>
            <td class="c-muted">42d</td>
          </tr>
          <tr>
            <td class="c-cyan">eks-terraform-gateway-5f7d2-k2l8w</td>
            <td>1/1</td>
            <td class="c-green fw-bold">Running</td>
            <td>0</td>
            <td class="c-muted">38d</td>
          </tr>
          <tr>
            <td class="c-cyan">prometheus-elk-stack-9c4b1-p7r5n</td>
            <td>1/1</td>
            <td class="c-green fw-bold">Running</td>
            <td>0</td>
            <td class="c-muted">38d</td>
          </tr>
        </tbody>
      </table>
    </div>`;
  },

  contact() {
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">Contact &amp; Profiles</h2>
          <div class="section-sub">contact.sh // Connect via GitHub, LinkedIn, or send a note</div>
        </div>
        <span class="ansi-badge cyan">${esc(PORTFOLIO_CONFIG.location)}</span>
      </div>
      <div class="contact-grid">
        <div class="panel-box">
          <div class="metric-label">Verified Channels</div>
          <div class="metric-box">
            <span class="metric-label">Availability</span>
            <span class="metric-val c-green">${esc(PORTFOLIO_CONFIG.availability)}</span>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding-top:6px; border-top:1px solid var(--border-soft);">
            <a class="cmd-link fw-bold" href="${esc(PORTFOLIO_CONFIG.socials.github)}" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a>
            <button type="button" class="pill-btn" data-copy-text="${esc(PORTFOLIO_CONFIG.socials.github)}">Copy URL</button>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding-top:6px; border-top:1px solid var(--border-soft);">
            <a class="cmd-link fw-bold" href="${esc(PORTFOLIO_CONFIG.socials.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn Profile ↗</a>
            <button type="button" class="pill-btn" data-copy-text="${esc(PORTFOLIO_CONFIG.socials.linkedin)}">Copy URL</button>
          </div>
          <div style="padding-top:6px;">
            <button type="button" class="pill-btn active" data-dl-resume="1">Download Resume (.md)</button>
          </div>
        </div>

        <form class="panel-box" data-contact-form="1" novalidate>
          <div class="metric-label">Message Handler</div>
          <div>
            <label class="field-label">Your Name *</label>
            <input type="text" name="sender" class="field-input" placeholder="e.g. Enter your Name" />
          </div>
          <div>
            <label class="field-label">Company / Team</label>
            <input type="text" name="org" class="field-input" placeholder="Optional" />
          </div>
          <div>
            <label class="field-label">Message *</label>
            <textarea name="message" rows="3" class="field-textarea" placeholder="Share details about your DevOps, Cloud, or SRE role..."></textarea>
          </div>
          <div data-form-status="1" class="hidden" style="font-size:11.5px;"></div>
          <button type="submit" class="pill-btn active" style="align-self:flex-start;">Send Message →</button>
        </form>
      </div>
    </div>`;
  },

  hireMe() {
    return `<div class="section-card" style="border-color:var(--green);">
      <div class="section-head">
        <div>
          <h2 class="section-title c-green">Root Access Granted // Ready to Ship</h2>
          <div class="section-sub">sudo hire-me — automated hiring handshake</div>
        </div>
        <span class="ansi-badge">VERIFIED 100%</span>
      </div>
      <div class="flow-banner">[████████████████████████] 100% · CI/CD · Kubernetes/EKS · Terraform · AWS &amp; Azure · Observability</div>
      <p class="c-muted" style="font-size:12.5px;">
        Ready to design resilient cloud infrastructure, accelerate release pipelines, and strengthen system reliability across your engineering teams.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <button type="button" class="pill-btn active" data-run="contact">Open Contact →</button>
        <button type="button" class="pill-btn" data-dl-resume="1">Download Resume (.md)</button>
        <button type="button" class="pill-btn" data-run="projects">Review Projects</button>
      </div>
    </div>`;
  },

  help() {
    const rows = [
      ['about / whoami', 'about.md — Profile overview & quick directory'],
      ['neofetch', 'neofetch.sys — System summary & stack card'],
      ['skills', 'skills.json — 8 skill categories with live grep filter'],
      ['projects', 'projects/ — 4 DevOps projects (or projects --open <id>)'],
      ['cat projects.yaml', 'projects.yaml — Line-numbered manifest (copy & download)'],
      ['experience', 'experience.log — Filterable TCS Pune engineering highlights'],
      ['kubectl get pods', 'cluster.k8s — Simulated production workload status'],
      ['contact', 'contact.sh — GitHub, LinkedIn & message form'],
      ['resume', 'Download Shankar_Deshpande_Resume.md'],
      ['theme <name>', 'Switch theme: dracula | catppuccin | amber | matrix | light'],
      ['workspace / stream / gui', 'Switch between Structured, CLI Log, or Readable view'],
      ['sudo hire-me', 'Run hiring handshake sequence'],
      ['clear', 'Reset viewport'],
    ];
    return `<div class="section-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">Command Reference</h2>
          <div class="section-sub">Click any command below or type it in the prompt dock</div>
        </div>
        <span class="ansi-badge amber">HELP</span>
      </div>
      <table class="spec-table">
        <thead>
          <tr><th>Command</th><th>Description</th></tr>
        </thead>
        <tbody>
          ${rows.map(([cmd, desc]) => `
            <tr>
              <td><button type="button" class="cmd-link fw-bold" data-run="${esc(cmd.split(' ')[0] === 'theme' ? 'theme catppuccin' : cmd.split(' / ')[0])}">${esc(cmd)}</button></td>
              <td class="c-muted">${esc(desc)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;
  },
};
