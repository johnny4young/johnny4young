#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';

const DIST_DIR = resolve(process.cwd(), 'dist');
const HEADERS_PATH = join(DIST_DIR, '_headers');
const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const DATA_SCRIPT_TYPES = new Set(['application/ld+json', 'speculationrules']);
// The analytics beacon is only in the pages when its token was set at build
// time, so its hosts are only allowed then.
const BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
const BEACON_SOURCES = { 'script-src': BEACON_SRC, 'connect-src': 'https://cloudflareinsights.com' };

async function collectHtmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await collectHtmlFiles(path));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(path);
    }
  }

  return files;
}

function getAttr(attrs, name) {
  const quoted = attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*["']([^"']+)["']`, 'i'));
  if (quoted?.[1]) {
    return quoted[1];
  }

  const bare = attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*([^\\s>]+)`, 'i'));
  return bare?.[1] ?? null;
}

function hasAttr(attrs, name) {
  return new RegExp(`(?:^|\\s)${name}(?:\\s*=|\\s|$)`, 'i').test(attrs);
}

function hashInlineScript(content) {
  const digest = createHash('sha256').update(content).digest('base64');
  return `'sha256-${digest}'`;
}

/** Add sources to one directive of a policy, creating it from 'self' if absent. */
function addSources(policy, directiveName, added) {
  const directives = policy.split(';').map((directive) => directive.trim()).filter(Boolean);
  const index = directives.findIndex((directive) => directive.startsWith(`${directiveName} `));
  const sources = index === -1 ? ["'self'"] : directives[index].split(/\s+/).slice(1);
  const merged = `${directiveName} ${Array.from(new Set([...sources, ...added])).join(' ')}`;

  if (index === -1) {
    directives.push(merged);
  } else {
    directives[index] = merged;
  }
  return directives.join('; ');
}

async function main() {
  const htmlFiles = await collectHtmlFiles(DIST_DIR);
  if (htmlFiles.length === 0) {
    throw new Error(`No HTML files in ${DIST_DIR}: run astro build first.`);
  }
  const dataScriptHashes = new Set();
  const executableInlineScripts = [];
  let hasBeacon = false;

  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    for (const match of html.matchAll(SCRIPT_RE)) {
      const attrs = match[1] ?? '';
      const content = match[2] ?? '';

      if (hasAttr(attrs, 'src')) {
        hasBeacon ||= getAttr(attrs, 'src') === BEACON_SRC;
        continue;
      }

      const type = getAttr(attrs, 'type')?.toLowerCase() ?? 'text/javascript';
      if (DATA_SCRIPT_TYPES.has(type)) {
        dataScriptHashes.add(hashInlineScript(content));
        continue;
      }

      executableInlineScripts.push(`${relative(DIST_DIR, file)}: <script${attrs}>`);
    }
  }

  if (executableInlineScripts.length > 0) {
    console.error('[csp] Refusing to allow executable inline scripts.');
    console.error('[csp] Move these scripts to public/scripts/ or add a deliberate CSP review:');
    for (const script of executableInlineScripts) {
      console.error(`  - ${script}`);
    }
    process.exit(1);
  }

  if (dataScriptHashes.size === 0 && !hasBeacon) {
    console.log('[csp] Nothing to add to the policy.');
    return;
  }

  const headers = await readFile(HEADERS_PATH, 'utf8');
  let found = false;
  const updated = headers.replace(/(Content-Security-Policy:\s*)([^\n]+)/, (_match, prefix, policy) => {
    found = true;
    let next = addSources(policy, 'script-src', Array.from(dataScriptHashes).sort());
    if (hasBeacon) {
      for (const [directive, source] of Object.entries(BEACON_SOURCES)) {
        next = addSources(next, directive, [source]);
      }
    }
    return `${prefix}${next}`;
  });

  if (!found) {
    throw new Error(`Content-Security-Policy header not found in ${HEADERS_PATH}`);
  }

  await writeFile(HEADERS_PATH, updated);
  console.log(
    `[csp] Added ${dataScriptHashes.size} data script hash source(s)${hasBeacon ? ' and the analytics hosts' : ''} to dist/_headers.`,
  );
}

await main();
