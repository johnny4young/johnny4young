import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { en } from '../src/i18n/en.ts';
import { es } from '../src/i18n/es.ts';
import { COUNTS, FEATURED, GROUPS, GROUP_COLS, NAMED, PROJECTS, primaryUrl } from '../src/data/projects.ts';

const root = join(import.meta.dirname, '..');

test('every project has a unique id that is safe as a URL fragment', () => {
  const ids = PROJECTS.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z][a-z0-9-]*$/);
});

test('every project says what it does in both languages', () => {
  for (const p of PROJECTS) {
    for (const lang of ['en', 'es'] as const) {
      assert.ok(p.need[lang].trim(), `${p.id}.need.${lang}`);
      assert.ok(p.desc[lang].trim(), `${p.id}.desc.${lang}`);
    }
  }
});

test('every project has a mark, and its files are on disk', () => {
  for (const p of PROJECTS) {
    assert.ok(p.icon || p.glyph, `${p.id} has neither an icon nor a glyph`);
    if (p.icon) assert.ok(existsSync(join(root, 'public/icons', p.icon)), `${p.id}: public/icons/${p.icon}`);
    if (p.shot) assert.ok(existsSync(join(root, 'src/assets/shots', `${p.shot}.jpg`)), `${p.id}: src/assets/shots/${p.shot}.jpg`);
  }
});

test('every link is https, and only lab projects may have nowhere to go', () => {
  for (const p of PROJECTS) {
    for (const url of [p.site?.url, p.demo, primaryUrl(p)]) {
      if (url) assert.match(url, /^https:\/\//, `${p.id}: ${url}`);
    }
    if (p.group !== 'lab') assert.ok(primaryUrl(p), `${p.id} has no site and no repo`);
    assert.ok(p.version || p.badge, `${p.id} shows neither a version nor a badge`);
    if (p.version) assert.match(p.version, /^v\d+\.\d+\.\d+$/, `${p.id}: ${p.version}`);
  }
});

test('every group is laid out, and both dictionaries name it', () => {
  for (const group of GROUPS) {
    assert.ok(GROUP_COLS[group] >= 1);
    assert.ok(PROJECTS.some((p) => p.group === group), `no project in ${group}`);
    for (const copy of [en, es]) {
      assert.ok(copy.projects.groups[group]);
      assert.ok(copy.projects.filters[group]);
    }
  }
});

test('the home page has what its layout expects', () => {
  // Tiles alternate 7/5 and 5/7, so they come in pairs; featured ones need a picture.
  assert.equal(FEATURED.length % 2, 0);
  for (const p of FEATURED) assert.ok(p.shot, `${p.id} is featured without a screenshot`);
  assert.deepEqual(FEATURED.map((p) => p.pin), FEATURED.map((_, index) => index + 1));
  assert.ok(NAMED.length > 0);
  assert.ok(COUNTS.published > 0);
  assert.equal(en.care.items.length, 3);
});
