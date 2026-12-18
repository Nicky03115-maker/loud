// Small inline icons. They take the text colour of the button or tab around them.

const svg = (body, viewBox = '0 0 24 24') => (
  `<svg class="icon" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`
);

export const ICONS = {
  learn: svg('<path d="M12 6.6C10.4 5.3 8.4 4.8 6 4.8H3v13h3c2.4 0 4.4.5 6 1.7 1.6-1.2 3.6-1.7 6-1.7h3v-13h-3c-2.4 0-4.4.5-6 1.7Z"/><path d="M12 6.6v13"/>'),
  tools: svg('<path d="M4 7h9M18.5 7H20M4 17h1.5M11 17h9"/><circle cx="15.8" cy="7" r="2.4"/><circle cx="8.2" cy="17" r="2.4"/>'),
  songs: svg('<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
  sing: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'),
  me: svg('<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.2c.7-3.6 3.5-5.7 7.2-5.7s6.5 2.1 7.2 5.7"/>'),
  arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowLeft: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  arrowUpRight: svg('<path d="M7 17 17 7M9 7h8v8"/>'),
  check: svg('<path d="m5 12.5 4.2 4.2L19 7"/>'),
  play: svg('<path d="M8 5.3v13.4L19 12 8 5.3Z" fill="currentColor" stroke="none"/>'),
  pause: svg('<path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" stroke="none"/>'),
  reset: svg('<path d="M4 11a8 8 0 1 1 2.3 6.1"/><path d="M4 5v6h6"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  wave: svg('<path d="M3 12h3l2.2-6 3.6 12 3-9 2 3H21"/>'),
  metro: svg('<path d="M9.2 3h5.6l4.2 18H5L9.2 3Z"/><path d="m12 16 4.3-9.2"/>'),
  grid: svg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16"/>'),
  print: svg('<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="9" rx="2"/><path d="M7 14h10v6H7z"/>'),
  download: svg('<path d="M12 4v10M8 11l4 4 4-4M5 19h14"/>'),
  bolt: `<svg class="icon icon-bolt" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.2 1.8 4.2 13.4h6L8.6 22.2 20 10.2h-6.6l-.2-8.4Z" fill="currentColor"/></svg>`,
  flame: svg('<path d="M12 3c.6 3.4 5.4 5.5 5.4 10.2A5.4 5.4 0 0 1 12 18.9a5.4 5.4 0 0 1-5.4-5.7C6.6 10.2 9 8.8 9.8 6.5c1 1 1.6 2 1.8 3.1.8-1.8.7-4.3.4-6.6Z"/><path d="M12 18.9c-1.6 0-2.8-1.2-2.8-2.8 0-1.4 1-2.2 1.6-3.4.8.6 1.2 1.3 1.3 2.1.4-.4.9-.7 1.4-.8.8.6 1.3 1.4 1.3 2.2 0 1.5-1.2 2.7-2.8 2.7Z"/>'),
  coin: svg('<circle cx="12" cy="12" r="8.5"/><path d="m12 7.3 1.4 2.9 3.2.4-2.3 2.2.6 3.2-2.9-1.6-2.9 1.6.6-3.2-2.3-2.2 3.2-.4L12 7.3Z"/>'),
  trophy: svg('<path d="M7 4h10v4.2a5 5 0 0 1-10 0V4Z"/><path d="M7 5.6H4.4v1.6a3 3 0 0 0 3 3M17 5.6h2.6v1.6a3 3 0 0 1-3 3M12 13.2v4M8.5 20h7M9.5 17h5v3h-5z"/>'),
  game: svg('<rect x="3" y="7" width="18" height="11" rx="3"/><path d="M7.5 10.4v3.2M5.9 12h3.2"/><circle cx="15.6" cy="11.3" r="1" fill="currentColor" stroke="none"/><circle cx="17.9" cy="13.8" r="1" fill="currentColor" stroke="none"/>'),
  star: svg('<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z"/>'),
  heart: svg('<path d="M12 20.3 4.9 13.5a4.6 4.6 0 0 1 0-6.6 4.9 4.9 0 0 1 7.1 0 4.9 4.9 0 0 1 7.1 0 4.6 4.6 0 0 1 0 6.6L12 20.3Z"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
  lock: svg('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>'),
  pick: svg('<path d="M12 3c4 0 7 3.2 6.4 7.3-.4 2.8-2.3 4.8-3.2 7.2-.7 1.9-1.7 3.5-3.2 3.5s-2.5-1.6-3.2-3.5c-.9-2.4-2.8-4.4-3.2-7.2C5 6.2 8 3 12 3Z"/>')
};

export function icon(name) {
  return ICONS[name] || '';
}

export function iconSpan(body, extraClass = '') {
  return `<svg class="icon ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}
