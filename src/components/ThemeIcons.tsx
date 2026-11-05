/**
 * Sun/moon icons used by the theme toggles (docs app + Icon Button demo).
 * Kept in one place so both switches render identical drawings.
 *
 * The moon is a gibbous crescent: outer circle r=7.5 centered exactly on the
 * viewBox center (12,12), bitten by a circle r=5.5 at (16,8) toward the
 * top-right. A classic corner-hugging crescent carries its visual mass
 * off-center, which made the icon jump next to the symmetric sun during the
 * swap — with the body centered, both icons read as sitting in one spot.
 * Horn points are the circle-circle intersections of those two circles
 * (a = (d² + R² − r²) / 2d = 5.127, h = 5.474 → (11.76, 4.51) and (19.5, 12.25),
 * each exactly 7.5 from (12,12)).
 *
 * The sun uses a bigger core (r=4.5) than a default glyph so its visual
 * weight matches the moon's body.
 */

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.25V4.05M12 19.95V21.75M2.25 12H4.05M19.95 12H21.75M5.11 5.11L6.38 6.38M17.62 6.38L18.89 5.11M5.11 18.89L6.38 17.62M17.62 17.62L18.89 18.89" />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} aria-hidden="true">
      <path d="M11.76 4.51A7.5 7.5 0 1 0 19.5 12.25 5.5 5.5 0 0 1 11.76 4.51Z" />
    </svg>
  );
}
