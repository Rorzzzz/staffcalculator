// Tiny markup for page content: [text](url), **bold**; strings starting "- " become list items.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, url) => {
      const ext = /^https?:/.test(url);
      return `<a href="${url}"${ext ? ' rel="noopener"' : ''}>${text}</a>`;
    });
}

/** Array of paragraphs/list items -> HTML. */
export function blocks(list) {
  let html = '', inList = false;
  for (const raw of list) {
    if (raw.startsWith('- ')) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${inline(raw.slice(2))}</li>`;
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<p>${inline(raw)}</p>`;
    }
  }
  if (inList) html += '</ul>';
  return html;
}

/** Plain text (for JSON-LD). */
export const plain = (s) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
