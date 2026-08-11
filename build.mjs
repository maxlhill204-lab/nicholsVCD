import { copyFile, link, mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';

await import('./validate.mjs');

const outputDirectory = 'dist';
const files = [
  'index.html',
  'products.html',
  'story.html',
  'journal.html',
  'styles.css',
  'script.js',
  'og.png'
];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of files) {
  const destination = join(outputDirectory, file);
  try {
    await link(file, destination);
  } catch (error) {
    await copyFile(file, destination);
  }
}

console.log(`Built ${files.length} static files in ${outputDirectory}/ for Vercel.`);
