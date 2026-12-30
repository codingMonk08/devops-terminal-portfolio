import '../styles/themes.css';
import '../styles/main.css';
import {
  EXPLORER_TREE,
  PORTFOLIO_CONFIG,
  PROJECTS_YAML,
  RESUME_MD,
  VALID_THEMES,
} from '../data/portfolioConfig.js';
import {
  copyText,
  downloadFile,
  esc,
  getAutocompleteMatch,
  suggestWord,
} from './utils.js';
import { Templates } from './templates.js';

// =====================================================================
// 1. STATE & DOM REFERENCES
// =====================================================================
const DOM = {
  stage: document.getElementById('stage'),
  win: document.getElementById('terminal-window'),
  halted: document.getElementById('halted-screen'),
  minDock: document.getElementById('minimized-dock'),
  sidebar: document.getElementById('sidebar'),
  mobileNav: document.getElementById('mobile-nav'),
  viewport: document.getElementById('viewport'),
  paneHeader: document.getElementById('pane-header'),
  paneCmd: document.getElementById('pane-active-cmd'),
  btnClearPane: document.getElementById('btn-clear-pane'),
  commandDock: document.getElementById('command-dock'),
  breadcrumbFile: document.getElementById('breadcrumb-file'),
  cliForm: document.getElementById('cli-form'),
  cliInput: document.getElementById('cli-input'),
  ghostTyped: document.getElementById('ghost-typed'),
  ghostHint: document.getElementById('ghost-hint'),
  themeSelect: document.getElementById('theme-select'),
  statusModeTag: document.getElementById('status-mode-tag'),
  statusThemeLabel: document.getElementById('status-theme-label'),
  toast: document.getElementById('toast'),
};

const State = {
  viewMode: 'structured', // 'structured' | 'stream' | 'gui'
  activeNode: 'about',
  activeFile: 'about.md',
  history: [],
  historyIdx: -1,
  isMaximized: false,
  toastTimer: null,
};

function showToast(msg) {
  DOM.toast.textContent = msg;
  DOM.toast.classList.add('show');
  if (State.toastTimer) clearTimeout(State.toastTimer);
  State.toastTimer = setTimeout(() => DOM.toast.classList.remove('show'), 2200);
}

function updateGhost() {
  const raw = DOM.cliInput.value;
  const match = getAutocompleteMatch(raw);
  if (match && raw.length > 0 && raw === raw.trimStart()) {
    DOM.ghostTyped.textContent = raw;
    DOM.ghostHint.textContent = match.slice(raw.length);
  } else {
    DOM.ghostTyped.textContent = '';
    DOM.ghostHint.textContent = '';
  }
}

// =====================================================================
// 2. EXPLORER SIDEBAR & MOBILE NAVIGATION
// =====================================================================
function renderNavigation() {
  DOM.sidebar.innerHTML = `
    <div class="sidebar-header">
      <span>EXPLORER</span>
      <span class="c-green">~/portfolio</span>
    </div>
    ${EXPLORER_TREE.map((grp) => `
      <div class="tree-group">
        <div class="tree-group-label">${esc(grp.group)}</div>
        ${grp.items.map((item) => `
          <button type="button" class="tree-item ${State.activeNode === item.id ? 'active' : ''}" data-tree-cmd="${esc(item.cmd)}">
            <span class="tree-item-left">
              <span class="tree-icon">${item.icon}</span>
              <span>${esc(item.file)}</span>
            </span>
            <span class="tree-badge">${esc(item.badge)}</span>
          </button>
        `).join('')}
      </div>
    `).join('')}
    <div class="sidebar-footer">
      <div class="status-line"><span class="status-dot"></span><span>${esc(PORTFOLIO_CONFIG.availability)}</span></div>
      <div style="display:flex; gap:8px; padding-top:2px;">
        <a class="cmd-link" href="${esc(PORTFOLIO_CONFIG.socials.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <span class="c-muted">·</span>
        <a class="cmd-link" href="${esc(PORTFOLIO_CONFIG.socials.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </div>
  `;

  const flatItems = EXPLORER_TREE.flatMap((g) => g.items);
  DOM.mobileNav.innerHTML = flatItems.map((item) => `
    <button type="button" class="mobile-tab ${State.activeNode === item.id ? 'active' : ''}" data-tree-cmd="${esc(item.cmd)}">
      ${item.icon} ${esc(item.file)}
    </button>
  `).join('');

  document.querySelectorAll('[data-tree-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (State.viewMode === 'gui') setViewMode('structured', false);
      executeCommand(btn.dataset.treeCmd);
    });
  });
}

// =====================================================================
// 3. SCOPED VIEWPORT INTERACTIONS
// =====================================================================
function wireScopedInteractions(container) {
  container.querySelectorAll('[data-run]').forEach((el) => {
    el.addEventListener('click', () => {
      if (State.viewMode === 'gui') setViewMode('structured', false);
      executeCommand(el.dataset.run);
    });
  });

  container.querySelectorAll('[data-copy-yaml]').forEach((b) =>
    b.addEventListener('click', () => copyText(PROJECTS_YAML, 'Copied projects.yaml!', showToast))
  );
  container.querySelectorAll('[data-dl-yaml]').forEach((b) =>
    b.addEventListener('click', () =>
      downloadFile('projects.yaml', PROJECTS_YAML, 'text/yaml;charset=utf-8', showToast)
    )
  );
  container.querySelectorAll('[data-copy-text]').forEach((b) =>
    b.addEventListener('click', () =>
      copyText(b.dataset.copyText, `Copied: ${b.dataset.copyText}`, showToast)
    )
  );
  container.querySelectorAll('[data-dl-resume]').forEach((b) =>
    b.addEventListener('click', () =>
      downloadFile('Shankar_Deshpande_Resume.md', RESUME_MD, 'text/markdown;charset=utf-8', showToast)
    )
  );

  const grepInput = container.querySelector('[data-skills-grep]');
  if (grepInput) {
    const cards = container.querySelectorAll('.skill-card');
    const countEl = container.querySelector('[data-skills-count]');
    grepInput.addEventListener('input', () => {
      const q = grepInput.value.trim().toLowerCase();
      let hits = 0;
      cards.forEach((card) => {
        const titleHit = card.dataset.cat.toLowerCase().includes(q);
        let cardShown = 0;
        card.querySelectorAll('.skill-chip').forEach((chip) => {
          const match = !q || titleHit || chip.textContent.toLowerCase().includes(q);
          chip.classList.toggle('hidden', !match);
          if (match) {
            cardShown++;
            hits++;
          }
        });
        card.classList.toggle('hidden', cardShown === 0);
      });
      if (countEl) countEl.textContent = q ? `${hits} match(es)` : '8 categories';
    });
  }

  const expBtns = container.querySelectorAll('[data-exp-filter]');
  if (expBtns.length) {
    const items = container.querySelectorAll('[data-exp-tag]');
    expBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.expFilter;
        expBtns.forEach((b) => b.classList.toggle('active', b === btn));
        items.forEach((li) => {
          li.classList.toggle('hidden', target !== 'all' && li.dataset.expTag !== target);
        });
      });
    });
  }

  const form = container.querySelector('[data-contact-form]');
  if (form) {
    const status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const sender = form.querySelector('[name="sender"]').value.trim();
      const org = form.querySelector('[name="org"]').value.trim();
      const msg = form.querySelector('[name="message"]').value.trim();
      if (sender.length < 2 || msg.length < 10) {
        status.className = 'c-red';
        status.textContent = '[exit 1] Please enter your name (2+ chars) and message (10+ chars).';
        status.classList.remove('hidden');
        return;
      }
      status.className = 'c-green';
      status.textContent = `[exit 0] Thanks, ${sender}${org ? ` (${org})` : ''}! Your message was validated locally — connect anytime via GitHub or LinkedIn.`;
      status.classList.remove('hidden');
      form.reset();
      showToast('Message validated!');
    });
  }
}

function renderOutput(cmdText, html, meta = {}) {
  if (meta.node) State.activeNode = meta.node;
  if (meta.file) State.activeFile = meta.file;

  DOM.breadcrumbFile.textContent = State.activeFile;
  DOM.paneCmd.textContent = cmdText || State.activeNode;
  renderNavigation();

  const entry = document.createElement('div');
  entry.className = 'entry';

  if (State.viewMode === 'stream') {
    const echo = cmdText
      ? `<div class="cmd-echo"><span class="c-green fw-bold">shankar@devops</span><span class="c-muted">:</span><span class="c-cyan">~</span><span class="c-muted">$</span> <span>${esc(cmdText)}</span></div>`
      : '';
    entry.innerHTML = echo + html;
    DOM.viewport.appendChild(entry);
    wireScopedInteractions(entry);
    requestAnimationFrame(() => {
      DOM.viewport.scrollTop = DOM.viewport.scrollHeight;
    });
  } else {
    DOM.viewport.innerHTML = '';
    entry.innerHTML = html;
    DOM.viewport.appendChild(entry);
    wireScopedInteractions(entry);
    DOM.viewport.scrollTop = 0;
  }
}

function renderReadableView() {
  DOM.viewport.innerHTML = `
    <div class="entry">${Templates.about()}</div>
    <div class="entry">${Templates.projects()}</div>
    <div class="entry">${Templates.yaml()}</div>
    <div class="entry">${Templates.skills()}</div>
    <div class="entry">${Templates.experience()}</div>
    <div class="entry">${Templates.contact()}</div>
  `;
  wireScopedInteractions(DOM.viewport);
  DOM.viewport.scrollTop = 0;
}

// =====================================================================
// 4. COMMAND ROUTER
// =====================================================================
function executeCommand(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return;

  State.history.push(trimmed);
  State.historyIdx = State.history.length;

  const lower = trimmed.toLowerCase();
  const parts = lower.split(/\s+/);
  const cmd = parts[0];

  if (cmd === 'workspace') { setViewMode('structured', true); return; }
  if (cmd === 'stream') { setViewMode('stream', true); return; }
  if (cmd === 'gui') { setViewMode('gui', true); return; }

  if (cmd === 'clear' || cmd === 'cls') {
    DOM.viewport.innerHTML = '';
    renderOutput('about', Templates.about(), { node: 'about', file: 'about.md' });
    return;
  }

  if (cmd === 'help' || cmd === '?') {
    renderOutput(trimmed, Templates.help(), { file: 'help.txt' });
    return;
  }

  if (cmd === 'about' || cmd === 'whoami') {
    renderOutput(trimmed, Templates.about(), { node: 'about', file: 'about.md' });
    return;
  }

  if (cmd === 'neofetch') {
    renderOutput(trimmed, Templates.neofetch(), { node: 'neofetch', file: 'neofetch.sys' });
    return;
  }

  if (cmd === 'skills') {
    renderOutput(trimmed, Templates.skills(), { node: 'skills', file: 'skills.json' });
    return;
  }

  if (cmd === 'projects') {
    const openIdx = parts.indexOf('--open');
    if (openIdx !== -1 && parts[openIdx + 1]) {
      const key = parts[openIdx + 1];
      const proj = PORTFOLIO_CONFIG.projects.find(
        (p) => p.id === key || p.slug === key || p.number === key || String(Number(p.number)) === key
      );
      if (proj) {
        renderOutput(trimmed, Templates.projectDetail(proj), {
          node: 'projects',
          file: `projects/${proj.id}.md`,
        });
        return;
      }
      renderOutput(
        trimmed,
        `<div class="section-card"><div class="c-red">Project '${esc(key)}' not found. Try <button type="button" class="cmd-link" data-run="projects --open cicd">cicd</button>, <button type="button" class="cmd-link" data-run="projects --open k8s">k8s</button>, <button type="button" class="cmd-link" data-run="projects --open cloud">cloud</button>, or <button type="button" class="cmd-link" data-run="projects --open obs">obs</button>.</div></div>`
      );
      return;
    }
    renderOutput(trimmed, Templates.projects(), { node: 'projects', file: 'projects/' });
    return;
  }

  if (lower === 'cat projects.yaml' || lower === 'projects.yaml' || lower === 'yaml') {
    renderOutput(trimmed, Templates.yaml(), { node: 'yaml', file: 'projects.yaml' });
    return;
  }

  if (cmd === 'experience' || cmd === 'exp') {
    renderOutput(trimmed, Templates.experience(), { node: 'experience', file: 'experience.log' });
    return;
  }

  if (lower.startsWith('kubectl')) {
    renderOutput(trimmed, Templates.kubectl(), { node: 'kubectl', file: 'cluster.k8s' });
    return;
  }

  if (cmd === 'contact') {
    renderOutput(trimmed, Templates.contact(), { node: 'contact', file: 'contact.sh' });
    return;
  }

  if (lower === 'sudo hire-me') {
    renderOutput(trimmed, Templates.hireMe(), { node: 'hire', file: 'hire-me.sh' });
    return;
  }

  if (cmd === 'resume') {
    downloadFile('Shankar_Deshpande_Resume.md', RESUME_MD, 'text/markdown;charset=utf-8', showToast);
    renderOutput(
      trimmed,
      `<div class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Resume Downloaded</h2>
            <div class="section-sub">Shankar_Deshpande_Resume.md</div>
          </div>
          <button type="button" class="pill-btn active" data-dl-resume="1">Download Again</button>
        </div>
      </div>`,
      { file: 'resume.md' }
    );
    return;
  }

  if (cmd === 'ls') {
    const allFiles = EXPLORER_TREE.flatMap((g) => g.items);
    renderOutput(
      trimmed,
      `<div class="section-card">
        <div class="section-head">
          <h2 class="section-title">Directory Listing</h2>
          <span class="ansi-badge">~/portfolio</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px 18px;">
          ${allFiles.map((f) => `<button type="button" class="cmd-link fw-bold" data-run="${esc(f.cmd)}">${f.icon} ${esc(f.file)}</button>`).join('')}
        </div>
      </div>`,
      { file: '~' }
    );
    return;
  }

  if (cmd === 'theme') {
    const target = parts[1];
    if (!target) {
      renderOutput(
        trimmed,
        `<div class="section-card">
          <div class="section-head"><h2 class="section-title">Select Theme</h2></div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${VALID_THEMES.map((t) => `<button type="button" class="pill-btn" data-run="theme ${t}">${t}</button>`).join('')}
          </div>
        </div>`
      );
      return;
    }
    if (applyTheme(target, true)) {
      renderOutput(trimmed, `<div class="section-card"><div class="c-green">[OK] Theme updated to <strong>${esc(target)}</strong>.</div></div>`);
    } else {
      renderOutput(trimmed, `<div class="section-card"><div class="c-red">Unknown theme '${esc(target)}'. Valid: ${VALID_THEMES.join(', ')}.</div></div>`);
    }
    return;
  }

  const suggestion = suggestWord(cmd);
  renderOutput(
    trimmed,
    `<div class="section-card">
      <div class="c-red fw-bold">zsh: command not found: ${esc(trimmed)}</div>
      <div class="c-muted" style="font-size:12.5px;">
        ${suggestion
          ? `Did you mean <button type="button" class="cmd-link fw-bold" data-run="${esc(suggestion)}">${esc(suggestion)}</button>? `
          : ''}
        Run <button type="button" class="cmd-link fw-bold" data-run="help">help</button> to view all available commands.
      </div>
    </div>`
  );
}

// =====================================================================
// 5. MODE & THEME CONTROLLERS
// =====================================================================
function applyTheme(name, announce = false) {
  const normalized = String(name || '').toLowerCase();
  if (!VALID_THEMES.includes(normalized)) return false;
  document.documentElement.setAttribute('data-theme', normalized);
  DOM.themeSelect.value = normalized;
  DOM.statusThemeLabel.textContent = normalized;
  try { localStorage.setItem('shankar_term_theme', normalized); } catch (e) {}
  if (announce) showToast(`Theme: ${normalized}`);
  return true;
}

function setViewMode(mode, renderNow = true) {
  State.viewMode = mode;
  document.querySelectorAll('[data-view-mode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.viewMode === mode);
  });

  const isGui = mode === 'gui';
  const isStream = mode === 'stream';

  DOM.commandDock.classList.toggle('hidden', isGui);
  DOM.paneHeader.classList.toggle('hidden', isGui);
  DOM.btnClearPane.classList.toggle('hidden', !isStream);
  DOM.statusModeTag.textContent = isGui ? 'READABLE' : isStream ? 'CLI LOG' : 'WORKSPACE';

  if (!renderNow) return;

  if (isGui) {
    DOM.breadcrumbFile.textContent = 'all-sections.html';
    renderReadableView();
  } else if (isStream) {
    DOM.viewport.innerHTML = '';
    renderOutput('about', Templates.about(), { node: 'about', file: 'about.md' });
    DOM.cliInput.focus();
  } else {
    renderOutput(State.activeNode, Templates[State.activeNode] ? Templates[State.activeNode]() : Templates.about(), {
      node: State.activeNode,
      file: State.activeFile,
    });
    DOM.cliInput.focus();
  }
}

// =====================================================================
// 6. EVENT LISTENERS & BOOTSTRAP
// =====================================================================
document.querySelectorAll('[data-view-mode]').forEach((btn) => {
  btn.addEventListener('click', () => setViewMode(btn.dataset.viewMode, true));
});

DOM.themeSelect.addEventListener('change', (e) => applyTheme(e.target.value, true));

document.getElementById('btn-top-resume').addEventListener('click', () =>
  downloadFile('Shankar_Deshpande_Resume.md', RESUME_MD, 'text/markdown;charset=utf-8', showToast)
);

document.getElementById('btn-clear-pane').addEventListener('click', () => executeCommand('clear'));

document.querySelectorAll('#pane-header [data-run]').forEach((btn) => {
  btn.addEventListener('click', () => executeCommand(btn.dataset.run));
});

document.getElementById('btn-close').addEventListener('click', () => {
  DOM.win.classList.add('hidden');
  DOM.minDock.classList.add('hidden');
  DOM.stage.classList.remove('maximized-stage');
  DOM.halted.classList.remove('hidden');
});

document.getElementById('btn-reboot').addEventListener('click', () => {
  DOM.halted.classList.add('hidden');
  DOM.win.classList.remove('hidden', 'maximized');
  State.isMaximized = false;
  setViewMode('structured', true);
  showToast('Terminal workspace rebooted');
});

document.getElementById('btn-min').addEventListener('click', () => {
  DOM.win.classList.add('hidden');
  DOM.minDock.classList.remove('hidden');
});

DOM.minDock.addEventListener('click', () => {
  DOM.minDock.classList.add('hidden');
  DOM.win.classList.remove('hidden');
  if (State.viewMode !== 'gui') DOM.cliInput.focus();
});

document.getElementById('btn-max').addEventListener('click', () => {
  State.isMaximized = !State.isMaximized;
  DOM.win.classList.toggle('maximized', State.isMaximized);
  DOM.stage.classList.toggle('maximized-stage', State.isMaximized);
});

DOM.cliForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = DOM.cliInput.value;
  DOM.cliInput.value = '';
  updateGhost();
  executeCommand(val);
});

DOM.cliInput.addEventListener('input', updateGhost);

DOM.cliInput.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const match = getAutocompleteMatch(DOM.cliInput.value);
    if (match) {
      DOM.cliInput.value = match;
      updateGhost();
    }
  } else if (e.key === 'ArrowRight') {
    const match = getAutocompleteMatch(DOM.cliInput.value);
    if (match && DOM.cliInput.selectionStart === DOM.cliInput.value.length) {
      DOM.cliInput.value = match;
      updateGhost();
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (State.history.length > 0 && State.historyIdx > 0) {
      State.historyIdx--;
      DOM.cliInput.value = State.history[State.historyIdx];
      updateGhost();
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (State.historyIdx < State.history.length - 1) {
      State.historyIdx++;
      DOM.cliInput.value = State.history[State.historyIdx];
    } else {
      State.historyIdx = State.history.length;
      DOM.cliInput.value = '';
    }
    updateGhost();
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
    e.preventDefault();
    if (State.viewMode !== 'gui') executeCommand('clear');
  }
});

// Boot
let savedTheme = 'dracula';
try { savedTheme = localStorage.getItem('shankar_term_theme') || 'dracula'; } catch (e) {}
applyTheme(VALID_THEMES.includes(savedTheme) ? savedTheme : 'dracula');
renderNavigation();
renderOutput('about', Templates.about(), { node: 'about', file: 'about.md' });
