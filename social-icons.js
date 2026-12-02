// Shared social icon SVGs and link renderers for ussi.dev
const SOCIAL_META = {
  linkedin: {
    label: 'LinkedIn',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
  },
  github: {
    label: 'GitHub',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>',
  },
  itchio: {
    label: 'itch.io',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" aria-hidden="true"><path d="M3.2 2h17.6l1.2 4.6a2.1 2.1 0 0 1-3.8 1.2 2.1 2.1 0 0 1-3.1 0 2.1 2.1 0 0 1-3.1 0 2.1 2.1 0 0 1-3.1 0 2.1 2.1 0 0 1-3.1 0A2.1 2.1 0 0 1 2 6.6L3.2 2zM3.5 9.6c.7.4 1.5.6 2.3.6.9 0 1.8-.3 2.5-.8.7.5 1.6.8 2.5.8.4 0 .8-.1 1.2-.2.4.1.8.2 1.2.2.9 0 1.8-.3 2.5-.8.7.5 1.6.8 2.5.8.8 0 1.6-.2 2.3-.6v8.9c0 1.9-1.5 3.5-3.5 3.5H7c-2 0-3.5-1.6-3.5-3.5V9.6zm4.6 2.2c-1.3 0-2.3 1.5-2.3 3.4 0 1.4.6 2.5 1.5 2.5.6 0 1-.5 1.4-1.2h6.6c.4.7.8 1.2 1.4 1.2.9 0 1.5-1.1 1.5-2.5 0-1.9-1-3.4-2.3-3.4-.7 0-1.4.4-2 .8h-3.8c-.6-.4-1.3-.8-2-.8zm3.9 1.6l2 2h-1.2v2.1h-1.6v-2.1H10l2-2z"/></svg>',
  },
  artstation: {
    label: 'ArtStation',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.77 16.88L3.63 20.1a2.1 2.1 0 0 0 1.82 1.05h11.3l-2.46-4.27H1.77zm19.99-.16a2.1 2.1 0 0 0-.29-1.05L14.48 3.55A2.1 2.1 0 0 0 12.66 2.5H9.03l10.67 18.48 1.77-3.07c.33-.57.29-.86.29-1.19zm-9.43-2.5L8.03 6.77l-4.3 7.45h8.6z"/></svg>',
  },
  instagram: {
    label: 'Instagram',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  },
};

function formatDisplayUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

function renderSocialIconLinks(hero, keys, className = 'btn btn--icon') {
  return keys
    .filter(k => hero[k] && SOCIAL_META[k])
    .map(k => {
      const { label, svg } = SOCIAL_META[k];
      return `<a href="${hero[k]}" target="_blank" rel="noopener" class="${className}" aria-label="${label}" title="${label}">${svg}</a>`;
    })
    .join('');
}

function renderSocialRows(hero, keys) {
  return keys
    .filter(k => hero[k] && SOCIAL_META[k])
    .map(k => {
      const { label, svg } = SOCIAL_META[k];
      const urlText = formatDisplayUrl(hero[k]);
      return `
        <a href="${hero[k]}" target="_blank" rel="noopener" class="social-link-item" aria-label="${label}: ${urlText}" title="${label}">
          <span class="social-link-item__icon">${svg}</span>
          <span class="social-link-item__url">${urlText} →</span>
        </a>
      `;
    })
    .join('');
}
