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

describe('Contact information', () => {
  test('phone number link is present', () => {
    const tel = document.querySelector('a[href^="tel:"]');
    expect(tel).not.toBeNull();
    expect(tel.getAttribute('href')).toContain('+7');
  });

  test('phone number is displayed in the header', () => {
    const numberEl = document.querySelector('.number');
    expect(numberEl).not.toBeNull();
    expect(numberEl.textContent).toMatch(/\+7/);
  });

  test('physical address is displayed', () => {
    const body = document.body.textContent;
    expect(body).toContain('Кемерово');
    expect(body).toContain('Кузнецкий проспект');
  });
});

describe('Services section', () => {
  test('services heading is present', () => {
    const headings = Array.from(document.querySelectorAll('h1'));
    const servicesHeading = headings.find(h => h.textContent.includes('Наши услуги'));
    expect(servicesHeading).toBeDefined();
  });

  test('lists at least 5 services', () => {
    const serviceItems = document.querySelectorAll('.about__left li');
    expect(serviceItems.length).toBeGreaterThanOrEqual(5);
  });

  test('each service item has an image', () => {
    const serviceItems = document.querySelectorAll('.about__left li');
    serviceItems.forEach(li => {
      const img = li.querySelector('img');
      expect(img).not.toBeNull();
    });
  });
});

describe('Schedule section', () => {
  test('working hours info is present', () => {
    const body = document.body.textContent;
    expect(body).toMatch(/Понедельник/);
    expect(body).toMatch(/Суббота/);
    expect(body).toMatch(/Воскресенье/);
  });

  test('contains time ranges', () => {
    const body = document.body.textContent;
    expect(body).toMatch(/10:00/);
    expect(body).toMatch(/18:00/);
  });
});

describe('Map section', () => {
  test('Yandex map script is embedded', () => {
    const scripts = document.querySelectorAll('script[src*="api-maps.yandex.ru"]');
    expect(scripts.length).toBe(1);
  });
});

describe('Footer', () => {
  test('footer contains copyright notice', () => {
    const footer = document.querySelector('footer');
    expect(footer).not.toBeNull();
    expect(footer.textContent).toContain('2021');
  });

  test('footer has rights text', () => {
    const rights = document.querySelector('.rights');
    expect(rights).not.toBeNull();
    expect(rights.textContent).toMatch(/права защищены/i);
  });
});

describe('Welcome section', () => {
  test('welcome section exists with company name', () => {
    const welcome = document.querySelector('.main__welcome');
    expect(welcome).not.toBeNull();
    expect(welcome.textContent).toContain('Аквасервис ТСФ');
  });

  test('welcome section has a description paragraph', () => {
    const p = document.querySelector('.main__welcome p');
    expect(p).not.toBeNull();
    expect(p.textContent.trim().length).toBeGreaterThan(0);
  });
});
