import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The URL of a file in public/, with a short hash of its content as a query.
 * The file keeps its name, so the CSP's script-src 'self' still admits it, and
 * the address changes whenever the file does, so it can be cached for good.
 */
export function versioned(path: string): string {
  const file = readFileSync(join(process.cwd(), 'public', path));
  return `${path}?v=${createHash('sha256').update(file).digest('hex').slice(0, 10)}`;
}
