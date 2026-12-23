import { readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const targets = new Set(['node_modules', 'dist', '.angular']);
const dryRun = process.argv.includes('--dry-run');
let removedCount = 0;

function cleanDirectory(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '.git') {
      continue;
    }

    const entryPath = path.join(directory, entry.name);
    if (targets.has(entry.name)) {
      if (dryRun) {
        console.log(`Would remove ${path.relative(root, entryPath)}`);
      } else {
        rmSync(entryPath, { recursive: true, force: true });
        console.log(`Removed ${path.relative(root, entryPath)}`);
      }
      removedCount += 1;
      continue;
    }

    cleanDirectory(entryPath);
  }
}

cleanDirectory(root);

if (removedCount === 0) {
  console.log('No generated directories found.');
} else if (dryRun) {
  console.log(`Dry run: ${removedCount} director${removedCount === 1 ? 'y' : 'ies'} found.`);
}
