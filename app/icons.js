// Original category icons: small inline SVGs drawn for this site, one per category.
// Stroke style, currentColor, so they tint with the card. No copied artwork.

const svg = (inner) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const icons = {
  TVs: () => svg('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  Audio: () =>
    svg('<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/>'),
  Laptops: () =>
    svg('<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>'),
  Gaming: () =>
    svg('<path d="M6 9h4M10 7v4"/><circle cx="15.5" cy="10.5" r="0.6" fill="currentColor"/><circle cx="18" cy="13" r="0.6" fill="currentColor"/><path d="M7 5h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.4 1.8L15 13h-6l-1.6 1.8A3 3 0 0 1 2 13v-3a5 5 0 0 1 5-5Z"/>'),
  "Smart home": () =>
    svg('<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><circle cx="12" cy="14.5" r="1.4"/>'),
  Home: () =>
    svg('<path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 11h20v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3Z"/><path d="M6 19v1.5M18 19v1.5"/>'),
  Kitchen: () =>
    svg('<path d="M4 10h16v2a8 8 0 0 1-16 0v-2Z"/><path d="M2 10h20"/><path d="M9 6c0-1.5 1-1.5 1-3M14 6c0-1.5 1-1.5 1-3"/>'),
  Toys: () =>
    svg('<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="8" y="13" width="8" height="8" rx="1"/>'),
  Fashion: () =>
    svg('<path d="M3 16v-2l4-3 3 2 4-4 4 3 3 1v3H3Z"/><path d="M3 19h18"/>'),
  Wearables: () =>
    svg('<rect x="8" y="7" width="8" height="10" rx="3"/><path d="M10 7V4h4v3M10 17v3h4v-3"/><path d="M12 10.5v2l1.5 1"/>'),
  "PC & storage": () =>
    svg('<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><circle cx="7" cy="7.5" r="1" fill="currentColor"/><circle cx="7" cy="16.5" r="1" fill="currentColor"/>'),
  Cameras: () =>
    svg('<rect x="2" y="7" width="20" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-2.5h5L16 7"/>'),
};

export function iconFor(category) {
  const fn = icons[category];
  return fn ? fn() : svg('<circle cx="12" cy="12" r="8"/>');
}
