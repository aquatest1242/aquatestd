/**
 * @jest-environment jsdom
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
let document;

beforeAll(() => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  document = new DOMParser().parseFromString(html, 'text/html');
});

describe('Static assets', () => {
  test('all <img> src files exist on disk', () => {
    const imgs = document.querySelectorAll('img');
    expect(imgs.length).toBeGreaterThan(0);

    imgs.forEach(img => {
      const src = img.getAttribute('src');
      const filePath = path.join(ROOT, src);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  });

  test('main.css file exists', () => {
    expect(fs.existsSync(path.join(ROOT, 'main.css'))).toBe(true);
  });

  test('favicon file exists', () => {
    expect(fs.existsSync(path.join(ROOT, 'icon.ico'))).toBe(true);
  });

  const expectedImages = ['1pump.png', '2tech.png', '3plumb.png', '4heater.png', '5mech.png'];

  test.each(expectedImages)('image %s exists on disk', (filename) => {
    expect(fs.existsSync(path.join(ROOT, filename))).toBe(true);
  });

  test('every image referenced in HTML has a non-empty src', () => {
    const imgs = document.querySelectorAll('img');
    imgs.forEach(img => {
      const src = img.getAttribute('src');
      expect(src).toBeTruthy();
      expect(src.trim().length).toBeGreaterThan(0);
    });
  });
});
