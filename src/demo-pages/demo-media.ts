/**
 * Demo images generated in code: an SVG encoded as a data URI.
 * No network, no large base64 payloads — each image is a few hundred characters.
 */

const svgUri = (body: string, width: number, height: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`,
  )}`;

const gradientDefs = (from: string, to: string) =>
  `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
  `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
  `</linearGradient></defs>`;

/** Abstract "photo": a gradient with two circles. */
export const gradientPhoto = (from: string, to: string, width = 640, height = 480) =>
  svgUri(
    `${gradientDefs(from, to)}` +
      `<rect width="${width}" height="${height}" fill="url(#g)"/>` +
      `<circle cx="${width * 0.74}" cy="${height * 0.32}" r="${height * 0.2}" fill="rgba(255,255,255,0.16)"/>` +
      `<circle cx="${width * 0.22}" cy="${height * 0.82}" r="${height * 0.26}" fill="rgba(0,0,0,0.12)"/>`,
    width,
    height,
  );

/** Portrait: a gradient with a silhouette (head and shoulders). */
export const portrait = (from: string, to: string) =>
  svgUri(
    `${gradientDefs(from, to)}` +
      `<rect width="160" height="160" fill="url(#g)"/>` +
      `<circle cx="80" cy="64" r="26" fill="rgba(255,255,255,0.86)"/>` +
      `<path d="M26 160a54 42 0 0 1 108 0z" fill="rgba(255,255,255,0.86)"/>`,
    160,
    160,
  );

/** Szeroki obrazek 400×100 z oznaczonymi bokami (L / C / P) — do demo dopasowania (fit):
 *  proportions clearly different from the frame, so each fit option shows what it does to the edges. */
export const wideStrip = (color = '#2bc585') =>
  svgUri(
    `<rect width="400" height="100" fill="#0f172a"/>` +
      `<rect width="40" height="100" fill="${color}"/>` +
      `<rect x="360" width="40" height="100" fill="#f472b6"/>` +
      `<circle cx="200" cy="50" r="34" fill="none" stroke="${color}" stroke-width="6"/>` +
      `<g font-family="sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#ffffff">` +
      `<text x="20" y="62">L</text><text x="200" y="62">C</text><text x="380" y="62">P</text></g>`,
    400,
    100,
  );

/** A URL that does not decode as an image — for the error-state demo (no network request at all). */
export const brokenImage = 'data:image/png;base64,AAAA';
