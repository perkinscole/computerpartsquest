// Simple line icons (SVG) for each part, so kids can recognize parts by sight.
// Each entry is the inner SVG markup; iconHtml() wraps it in a styled <svg>.

const ICONS = {
  "motherboard":
    '<rect x="3" y="4" width="18" height="16" rx="1.5"/>' +
    '<rect x="6.5" y="8" width="6" height="6" rx="1"/>' +
    '<line x1="15.5" y1="8" x2="18" y2="8"/>' +
    '<line x1="15.5" y1="11" x2="18" y2="11"/>' +
    '<line x1="15.5" y1="14" x2="18" y2="14"/>' +
    '<line x1="6.5" y1="17" x2="12.5" y2="17"/>',
  "cpu":
    '<rect x="6" y="6" width="12" height="12" rx="1.5"/>' +
    '<rect x="9.5" y="9.5" width="5" height="5" rx="0.5"/>' +
    '<line x1="9" y1="3" x2="9" y2="6"/><line x1="15" y1="3" x2="15" y2="6"/>' +
    '<line x1="9" y1="18" x2="9" y2="21"/><line x1="15" y1="18" x2="15" y2="21"/>' +
    '<line x1="3" y1="9" x2="6" y2="9"/><line x1="3" y1="15" x2="6" y2="15"/>' +
    '<line x1="18" y1="9" x2="21" y2="9"/><line x1="18" y1="15" x2="21" y2="15"/>',
  "ram":
    '<rect x="2" y="7" width="20" height="9" rx="1"/>' +
    '<line x1="6" y1="7" x2="6" y2="16"/><line x1="10" y1="7" x2="10" y2="16"/>' +
    '<line x1="14" y1="7" x2="14" y2="16"/><line x1="18" y1="7" x2="18" y2="16"/>' +
    '<line x1="9" y1="16" x2="9" y2="18"/><line x1="15" y1="16" x2="15" y2="18"/>',
  "gpu":
    '<rect x="3" y="6" width="18" height="11" rx="1"/>' +
    '<circle cx="9" cy="11.5" r="3.2"/><circle cx="9" cy="11.5" r="0.8"/>' +
    '<line x1="14" y1="9.5" x2="18" y2="9.5"/><line x1="14" y1="13" x2="18" y2="13"/>' +
    '<line x1="6" y1="17" x2="6" y2="20"/>',
  "storage":
    '<rect x="4" y="5" width="16" height="14" rx="1.5"/>' +
    '<circle cx="11" cy="12" r="4"/><circle cx="11" cy="12" r="0.8"/>' +
    '<line x1="17.5" y1="6.5" x2="13.2" y2="10"/>',
  "psu":
    '<rect x="3" y="6" width="18" height="12" rx="1.5"/>' +
    '<circle cx="9" cy="12" r="3"/><line x1="9" y1="9.2" x2="9" y2="12"/>' +
    '<line x1="15" y1="10" x2="18" y2="10"/><line x1="15" y1="14" x2="18" y2="14"/>',
  "case":
    '<rect x="6" y="2.5" width="12" height="19" rx="1.5"/>' +
    '<circle cx="12" cy="6" r="1"/>' +
    '<line x1="9" y1="9.5" x2="15" y2="9.5"/><line x1="9" y1="12" x2="15" y2="12"/>' +
    '<line x1="9" y1="14.5" x2="13" y2="14.5"/>',
  "monitor":
    '<rect x="3" y="4" width="18" height="12" rx="1.5"/>' +
    '<line x1="12" y1="16" x2="12" y2="20"/><line x1="8.5" y1="20" x2="15.5" y2="20"/>',
  "keyboard":
    '<rect x="2" y="6" width="20" height="12" rx="1.5"/>' +
    '<line x1="5" y1="10" x2="7" y2="10"/><line x1="9" y1="10" x2="11" y2="10"/>' +
    '<line x1="13" y1="10" x2="15" y2="10"/><line x1="17" y1="10" x2="19" y2="10"/>' +
    '<line x1="5" y1="13" x2="7" y2="13"/><line x1="9" y1="13" x2="11" y2="13"/>' +
    '<line x1="13" y1="13" x2="15" y2="13"/><line x1="17" y1="13" x2="19" y2="13"/>' +
    '<line x1="8" y1="15.5" x2="16" y2="15.5"/>',
  "mouse":
    '<rect x="7" y="3" width="10" height="18" rx="5"/>' +
    '<line x1="12" y1="3.5" x2="12" y2="10"/>',
  "headset":
    '<path d="M5 13 V11.5 a7 7 0 0 1 14 0 V13"/>' +
    '<rect x="3.5" y="13" width="3" height="6" rx="1.3"/>' +
    '<rect x="17.5" y="13" width="3" height="6" rx="1.3"/>' +
    '<path d="M19 19 v1 a2 2 0 0 1 -2 2 h-3"/>',
  "cpu-cooler":
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.8"/>' +
    '<line x1="12" y1="10.2" x2="12" y2="4.5"/><line x1="13.8" y1="12" x2="19.5" y2="12"/>' +
    '<line x1="12" y1="13.8" x2="12" y2="19.5"/><line x1="10.2" y1="12" x2="4.5" y2="12"/>',
  "case-fan":
    '<rect x="3" y="3" width="18" height="18" rx="2"/>' +
    '<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.4"/>' +
    '<line x1="12" y1="10.6" x2="12" y2="6"/><line x1="13.4" y1="12" x2="18" y2="12"/>' +
    '<line x1="12" y1="13.4" x2="12" y2="18"/><line x1="10.6" y1="12" x2="6" y2="12"/>',
  "network-card":
    '<path d="M4.5 9 a10.5 10.5 0 0 1 15 0"/>' +
    '<path d="M7.5 12 a6.5 6.5 0 0 1 9 0"/>' +
    '<path d="M10 15 a3 3 0 0 1 4 0"/>' +
    '<circle cx="12" cy="18" r="0.8"/>',
};

// Returns a full <svg> string for the given part id. `cls` is added to the class list.
function iconHtml(id, cls) {
  const inner = ICONS[id] || '<circle cx="12" cy="12" r="9"/>';
  return (
    '<svg class="part-icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    inner +
    "</svg>"
  );
}
