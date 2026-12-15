import { BRAND_ASSETS } from '../data/media';

/**
 * Displays THE METAL EXPERTS' official brand logo derived from the supplied artwork.
 * Uses transparent WebP with PNG fallback matched to dark (#171A1D) or light (#E8E5DE) surfaces.
 */
export function BrandLogo({ variant = 'dark', compact = false, className = '' }) {
  const isDark = variant === 'dark';
  const webpSrc = compact
    ? isDark
      ? BRAND_ASSETS.monogramDark
      : BRAND_ASSETS.monogramLight
    : isDark
    ? BRAND_ASSETS.logoDark
    : BRAND_ASSETS.logoLight;

  const pngSrc = compact
    ? isDark
      ? '/brand/tme-monogram-dark.png'
      : '/brand/tme-monogram-light.png'
    : isDark
    ? BRAND_ASSETS.logoDarkFallback
    : BRAND_ASSETS.logoLightFallback;

  const width = compact ? 854 : 854;
  const height = compact ? 289 : 407;

  return (
    <picture className="inline-block">
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={pngSrc}
        alt="THE METAL EXPERTS — Welding, Fabrication, Excellence"
        width={width}
        height={height}
        className={`block h-auto object-contain select-none ${className}`}
        decoding="async"
      />
    </picture>
  );
}
