export const BRAND_ASSETS = {
  logoLight: '/brand/tme-logo-light.webp',
  logoLightFallback: '/brand/tme-logo-light.png',
  logoDark: '/brand/tme-logo-dark.webp',
  logoDarkFallback: '/brand/tme-logo-dark.png',
  monogramDark: '/brand/tme-monogram-dark.webp',
  monogramLight: '/brand/tme-monogram-light.webp',
  originalLogo: '/brand/tme-logo-original.jpg',
  ogDefault: '/brand/og-default.jpg',
};

export function getMediaSlot(slotId) {
  const src = slotId === 'hero-workshop'
    ? '/images/hero/workshop-fabrication.webp'
    : '/images/services/' + slotId + '.webp';
  return { src };
}
