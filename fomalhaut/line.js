// Draws a sentence as an SVG in the site's italic, outlines only.

const SIZE = 17;
const COLORS = { dark: '#9198a1', light: '#59636e' };

export function line(text, theme, glyphs) {
  const color = COLORS[theme] ?? COLORS.dark;
  const scale = SIZE / glyphs.unitsPerEm;
  let x = 0;
  let paths = '';
  for (const ch of text) {
    const [advance, path] = glyphs.chars[ch];
    if (path) paths += `<path transform="translate(${x} 0)" d="${path}"/>`;
    x += advance;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(x * scale)}" height="24" role="img" aria-label="${text}">` +
    `<g fill="${color}" transform="translate(0 18) scale(${scale} ${-scale})">${paths}</g></svg>`;
}
