import assert from 'node:assert/strict';
import { test } from 'node:test';
import { alternateLinks, canonicalUrl, fill, localizePath, stripLocaleFromPath, switchLocalePath } from '../src/lib/i18n.ts';
import { SITE } from '../src/lib/site.ts';

test('a path loses its locale, and the .html and index a file build adds', () => {
  const cases: Array<[string, string]> = [
    ['/', '/'],
    ['/index.html', '/'],
    ['/es', '/'],
    ['/es.html', '/'],
    ['/es/', '/'],
    ['/projects', '/projects'],
    ['/projects.html', '/projects'],
    ['/projects/', '/projects'],
    ['/es/about.html', '/about'],
  ];
  for (const [input, expected] of cases) assert.equal(stripLocaleFromPath(input), expected, input);
});

test('English paths stay bare and Spanish ones sit under /es', () => {
  assert.equal(localizePath('en', '/'), '/');
  assert.equal(localizePath('es', '/'), '/es');
  assert.equal(localizePath('es', '/projects#gancho'), '/es/projects#gancho');
  assert.equal(localizePath('en', '/es/about'), '/about');
  assert.equal(localizePath('es', 'https://gancho.app'), 'https://gancho.app');
});

test('the language switch lands on the same page', () => {
  assert.equal(switchLocalePath('/es/about.html', 'en'), '/about');
  assert.equal(switchLocalePath('/projects.html', 'es'), '/es/projects');
  assert.equal(switchLocalePath('/index.html', 'es'), '/es');
});

test('canonical and alternate links never carry .html or a trailing slash', () => {
  assert.equal(canonicalUrl('es', '/es/projects.html'), `${SITE.url}/es/projects`);
  assert.equal(canonicalUrl('en', '/index.html'), `${SITE.url}/`);
  assert.deepEqual(
    alternateLinks('/es/about.html').map((link) => `${link.hreflang} ${link.href}`),
    [`en ${SITE.url}/about`, `es ${SITE.url}/es/about`, `x-default ${SITE.url}/about`],
  );
});

test('fill replaces every slot and refuses an unknown one', () => {
  assert.equal(fill('{a} and {b}', { a: 1, b: 'two' }), '1 and two');
  assert.throws(() => fill('{missing}', {}));
});
