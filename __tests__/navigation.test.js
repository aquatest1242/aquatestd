/**
 * @jest-environment jsdom
 */
const fs = require('fs');
const path = require('path');

let document;

beforeAll(() => {
  const html = fs.readFileSync(path.resolve(__dirname, '..', 'index.html'), 'utf8');
  document = new DOMParser().parseFromString(html, 'text/html');
});

describe('Navigation', () => {
  test('contains a <nav> element', () => {
    expect(document.querySelector('nav')).not.toBeNull();
  });

  test('nav has at least 3 links', () => {
    const links = document.querySelectorAll('nav a');
    expect(links.length).toBeGreaterThanOrEqual(3);
  });

  test('nav links reference correct anchors', () => {
    const hrefs = Array.from(document.querySelectorAll('nav a')).map(a => a.getAttribute('href'));
    expect(hrefs).toContain('#kont');
    expect(hrefs).toContain('#uss');
    expect(hrefs).toContain('#grafik');
  });

  test('anchor targets exist in the document', () => {
    const anchors = document.querySelectorAll('a[name="uss"], a[name="kont"], a[name="grafik"]');
    const names = Array.from(anchors).map(a => a.getAttribute('name'));
    expect(names).toContain('uss');
    expect(names).toContain('kont');
    expect(names).toContain('grafik');
  });

  test('header contains the company logo text', () => {
    const logo = document.querySelector('.header__logo');
    expect(logo).not.toBeNull();
    expect(logo.textContent).toContain('Аквасервис');
  });

  test('mobile menu icon exists', () => {
    const icon = document.querySelector('#menu.icon');
    expect(icon).not.toBeNull();
  });
});
