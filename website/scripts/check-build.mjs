#!/usr/bin/env node

// Checks on the built stylesheets for two things the CSS toolchain has got
// wrong before, neither of which shows in the dev server.

import { readdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const CSS_DIR = resolve(process.cwd(), 'dist', 'static');
const TOKENS_PATH = resolve(process.cwd(), 'src', 'styles', 'tokens.css');

const files = (await readdir(CSS_DIR).catch(() => [])).filter((name) => name.endsWith('.css'));
if (files.length === 0) {
  throw new Error(`No stylesheets in ${CSS_DIR}: run astro build first.`);
}
const css = (await Promise.all(files.map((name) => readFile(join(CSS_DIR, name), 'utf8')))).join('\n');
const problems = [];

// Every theme token must reach the output, used by Tailwind or not.
const theme = (await readFile(TOKENS_PATH, 'utf8')).match(/@theme[^{]*\{([^}]*)\}/)?.[1] ?? '';
const tokens = Array.from(theme.matchAll(/(--[\w-]+)\s*:/g), (match) => match[1]);
if (tokens.length === 0) {
  throw new Error(`No theme tokens found in ${TOKENS_PATH}.`);
}
for (const token of tokens) {
  if (!css.includes(`${token}:`)) problems.push(`theme token ${token} is missing from the built CSS`);
}

// A timeline inside the `animation` shorthand is dropped by browsers.
const folded = css.match(/animation:[^;}]*(?:view\(|scroll\(|\s--[\w-]+)[^;}]*/g) ?? [];
for (const declaration of folded) problems.push(`timeline folded into the shorthand: ${declaration}`);
if (!css.includes('animation-timeline:')) problems.push('no animation-timeline declaration survived the build');
// LightningCSS corrupts `entry 0% exit 100%` into `entry exit 0%`; use `cover` instead.
const badRanges = css.match(/animation-range:[^;}]*exit\s+0%/g) ?? [];
for (const declaration of badRanges) problems.push(`corrupted animation-range in built CSS: ${declaration}`);

if (problems.length > 0) {
  console.error('[css] The built stylesheets are broken:');
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log(`[css] ${files.length} stylesheet(s): ${tokens.length} theme tokens and the scroll timelines are in place.`);
