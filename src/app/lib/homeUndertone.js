export const HOME_UNDERTONE_FALLBACK = '#000000';
export const OFF_HOME_THEME_COLOR = '#ffffff';
export const HOME_UNDERTONE_OVERLAY_ALPHA = 0.92;

export function resolveHomeUndertone(value) {
  const raw = String(value || '').trim();
  return raw || HOME_UNDERTONE_FALLBACK;
}

function normalizeHex(value) {
  const raw = String(value || '').trim();
  const hex = raw.startsWith('#') ? raw.slice(1) : raw;
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return hex.split('').map((char) => char + char).join('');
  }
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    return hex;
  }
  return null;
}

export function homeUndertoneOverlay(value, alpha = HOME_UNDERTONE_OVERLAY_ALPHA) {
  const hex = normalizeHex(resolveHomeUndertone(value));
  if (!hex) {
    return `rgba(0, 0, 0, ${alpha})`;
  }
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
