/**
 * Brand logo components
 *
 * Raster brand assets served from /branding, wrapped so call sites use the
 * same <Logo className="..."/> pattern as the inline SVG icons in
 * ProviderIcons.tsx rather than reaching for a raw <img> tag.
 */

interface LogoProps {
  className?: string;
}

/**
 * Square app-icon artwork, transparent background (flood-filled from the
 * original white-background export — see branding/brand-sheet-reference.jpg
 * for the source lockup). Safe to use over any header background, light or
 * dark, without showing a white box.
 */
export function AppIcon({ className }: LogoProps) {
  return <img src="/branding/app-icon.png" alt="" className={className} aria-hidden="true" />;
}

/**
 * Full lockup — icon plus the "Ticket Craft" wordmark — on a flat white
 * background. For white/light surfaces only (README, docs); the white
 * background will show as a visible box over the app's own translucent or
 * dark surfaces.
 */
export function PrimaryLogo({ className }: LogoProps) {
  return <img src="/branding/primary-logo.jpg" alt="Ticket Craft" className={className} />;
}
