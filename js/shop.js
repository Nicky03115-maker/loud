// Theme swatches, live preview and a harmless reader for old avatar data.
// Color themes are all free and selectable in Me.

const LEGACY_SHOP_KEY = 'loud.shop.v1';

export function readLegacyAvatar() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(LEGACY_SHOP_KEY);
    if (!raw) return {};
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    if (saved.avatar && typeof saved.avatar === 'object' && !Array.isArray(saved.avatar)) {
      return { ...saved.avatar };
    }
    return {};
  } catch {
    return {};
  }
}

export function themeSwatchMarkup(theme) {
  const id = theme && theme.id ? theme.id : 'dark';
  return `<span class="theme-swatch theme-swatch-${id}" aria-hidden="true"><i></i><i></i><i></i></span>`;
}

export function themePreviewMarkup(theme) {
  const name = theme && theme.name ? theme.name : 'Dark';
  return `<div class="theme-preview" data-theme-preview aria-label="Live preview of ${name}">
    <div class="theme-preview-top">
      <p class="eyebrow">Live preview</p>
      <strong data-theme-preview-name>${name}</strong>
    </div>
    <div class="theme-preview-stage" aria-hidden="true">
      <div class="theme-preview-copy">
        <strong>Ready to tune</strong>
        <span>Cards, buttons, meter and tuner follow this pack.</span>
      </div>
      <div class="theme-preview-ui">
        <span class="theme-preview-btn">Start tuner</span>
        <span class="theme-preview-chip">String 3 · G</span>
      </div>
      <div class="theme-preview-tuner">
        <span class="theme-preview-peg"></span>
        <span class="theme-preview-post"></span>
        <span class="theme-preview-string"></span>
        <span class="theme-preview-arrow"></span>
      </div>
    </div>
  </div>`;
}
