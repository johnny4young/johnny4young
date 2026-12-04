import assert from 'node:assert/strict';
import { test } from 'node:test';
import { en } from '../src/i18n/en.ts';
import { es } from '../src/i18n/es.ts';

function keysOf(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`];
  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) => keysOf(child, prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

function strings(value: unknown, path: string, out: Array<[string, string]> = []): Array<[string, string]> {
  if (typeof value === 'string') out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((item, index) => strings(item, `${path}[${index}]`, out));
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) strings(child, path ? `${path}.${key}` : key, out);
  }
  return out;
}

const slots = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

test('the Spanish dictionary mirrors the English one key for key', () => {
  assert.deepEqual(keysOf(es).sort(), keysOf(en).sort());
});

test('no dictionary string is empty or left as a placeholder', () => {
  for (const [path, value] of [...strings(en, 'en'), ...strings(es, 'es')]) {
    // A headline part may be empty when the highlight opens or closes it.
    if (/\.(before|after)$/.test(path)) continue;
    assert.ok(value.trim().length > 0, `${path} is empty`);
    assert.ok(!/lorem ipsum/i.test(value) && !/\b(TODO|TBD|FIXME)\b/.test(value), `${path} still holds a placeholder`);
  }
});

test('both languages fill the same {slots} in every string', () => {
  const spanish = new Map(strings(es, ''));
  for (const [path, value] of strings(en, '')) {
    assert.deepEqual(slots(spanish.get(path) ?? ''), slots(value), `${path} uses different slots`);
  }
});

test('Spanish copy uses tú, never voseo or vosotros', () => {
  for (const [path, value] of strings(es, 'es')) {
    assert.ok(!/\b(vos|podés|tenés|querés|sabés|vosotros|habéis|tenéis|podéis)\b/i.test(value), `${path}: ${value}`);
  }
});
