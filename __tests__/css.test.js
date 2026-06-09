const fs = require('fs');
const path = require('path');

let css;

beforeAll(() => {
  css = fs.readFileSync(path.resolve(__dirname, '..', 'main.css'), 'utf8');
});

describe('CSS stylesheet', () => {
  test('resets margin and padding on universal selector', () => {
    expect(css).toMatch(/\*\s*\{[^}]*margin\s*:\s*0/);
    expect(css).toMatch(/\*\s*\{[^}]*padding\s*:\s*0/);
  });

  test('removes text-decoration from links', () => {
    expect(css).toMatch(/a\s*\{[^}]*text-decoration\s*:\s*none/);
  });

  test('removes list-style from list items', () => {
    expect(css).toMatch(/li\s*\{[^}]*list-style\s*:\s*none/);
  });

  test('sets font-family on body', () => {
    expect(css).toMatch(/body\s*\{[^}]*font-family/);
  });

  test('header is sticky positioned', () => {
    expect(css).toMatch(/header\s*\{[^}]*position\s*:\s*sticky/);
  });

  test('header has a z-index for stacking', () => {
    expect(css).toMatch(/header\s*\{[^}]*z-index/);
  });

  test('horizontal rules use orange background', () => {
    expect(css).toMatch(/hr\s*\{[^}]*background-color\s*:\s*orange/);
  });
});

describe('CSS responsive design', () => {
  test('contains at least one @media query', () => {
    const mediaMatches = css.match(/@media/g);
    expect(mediaMatches).not.toBeNull();
    expect(mediaMatches.length).toBeGreaterThanOrEqual(1);
  });

  test('has a breakpoint at 1200px', () => {
    expect(css).toMatch(/@media[^{]*max-width\s*:\s*1200px/);
  });

  test('has a breakpoint at 1010px', () => {
    expect(css).toMatch(/@media[^{]*max-width\s*:\s*1010px/);
  });

  test('hides nav links on small screens', () => {
    expect(css).toMatch(/\.topnav a\s*\{[^}]*display\s*:\s*none/);
  });

  test('shows icon on small screens', () => {
    expect(css).toMatch(/\.topnav a\.icon\s*\{[^}]*display\s*:\s*block/);
  });
});
