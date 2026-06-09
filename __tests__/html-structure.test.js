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

describe('HTML document structure', () => {
  test('has correct doctype and lang attribute', () => {
    const raw = fs.readFileSync(path.resolve(__dirname, '..', 'index.html'), 'utf8');
    expect(raw.trimStart().toLowerCase()).toMatch(/^<!doctype html>/);
    expect(document.documentElement.getAttribute('lang')).toBe('en');
  });

  test('contains <head> with charset and viewport meta tags', () => {
    const charset = document.querySelector('meta[charset]');
    expect(charset).not.toBeNull();
    expect(charset.getAttribute('charset').toUpperCase()).toBe('UTF-8');

    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).not.toBeNull();
    expect(viewport.getAttribute('content')).toContain('width=device-width');
  });

  test('has a <title>', () => {
    const title = document.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent.trim().length).toBeGreaterThan(0);
  });

  test('links the main.css stylesheet', () => {
    const link = document.querySelector('link[rel="stylesheet"][href="main.css"]');
    expect(link).not.toBeNull();
  });

  test('links the favicon', () => {
    const icon = document.querySelector('link[rel="shortcut icon"]');
    expect(icon).not.toBeNull();
    expect(icon.getAttribute('href')).toBe('icon.ico');
  });

  test('has <header>, <main>, and <footer> landmarks', () => {
    expect(document.querySelector('header')).not.toBeNull();
    expect(document.querySelector('main')).not.toBeNull();
    expect(document.querySelector('footer')).not.toBeNull();
  });
});
