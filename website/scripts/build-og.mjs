#!/usr/bin/env node

// Renders the share image from scripts/og.svg into public/og.png. Run it by
// hand (npm run og) after editing the SVG; the PNG is committed. The text is
// drawn with the fonts installed on this machine (Inter, else Helvetica).
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const source = resolve(import.meta.dirname, 'og.svg');
const target = resolve(import.meta.dirname, '..', 'public', 'og.png');

const svg = await readFile(source);
const info = await sharp(svg).resize(1200, 630).png({ compressionLevel: 9 }).toFile(target);
console.log(`[og] Wrote ${target} (${info.width}x${info.height}, ${info.size} bytes).`);
