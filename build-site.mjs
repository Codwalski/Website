import { cpSync, mkdirSync } from 'node:fs';

// Keep the local preview at the repo root and publish only the portfolio.
mkdirSync('public', { recursive: true });
for (const file of [
  'index.html', 'style.css', 'portfolio.css', 'theme.css',
  'theme.js', 'projects.js', 'sketches.js', 'site.js', 'drawings.js',
  'assets'
]) {
  cpSync(file, `public/${file}`, { recursive: true });
}
