import { COMMAND_CATALOG, SUGGEST_WORDS } from '../data/portfolioConfig.js';

export function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function copyText(text, label, notify) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    if (notify) notify(label || 'Copied to clipboard!');
  } catch (e) {
    if (notify) notify('Unable to copy automatically.');
  }
  document.body.removeChild(ta);
}

export function downloadFile(filename, content, mime, notify) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (notify) notify(`Downloaded ${filename}`);
}

export function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[a.length][b.length];
}

export function suggestWord(token) {
  let best = null;
  let min = 99;
  for (const w of SUGGEST_WORDS) {
    const d = levenshtein(token, w);
    if (d < min) {
      min = d;
      best = w;
    }
  }
  return min <= 3 ? best : null;
}

export function getAutocompleteMatch(val) {
  const lower = val.toLowerCase();
  if (!lower.trim()) return '';
  return COMMAND_CATALOG.find((c) => c.startsWith(lower) && c !== lower) || '';
}
