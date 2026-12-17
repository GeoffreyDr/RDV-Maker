// Copie dist/ vers preview/ avec des liens relatifs (pour un aperçu hébergé hors racine).
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
rmSync('preview', { recursive: true, force: true });
cpSync('dist', 'preview', { recursive: true });
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk('preview')) {
  if (file.endsWith('.css')) { writeFileSync(file, readFileSync(file, 'utf8').replace(/url\(\/_astro\//g, 'url(./')); continue; }
  if (!file.endsWith('.html')) continue;
  const dir = dirname(file);
  const rel = (abs) => {
    const [path, hash = ''] = abs.split('#');
    let target = join('preview', path);
    if (path.endsWith('/') || path === '') target = join(target, 'index.html');
    if (!existsSync(target) && existsSync(target + '/index.html')) target = target + '/index.html';
    let r = relative(dir, target) || 'index.html';
    return r + (hash ? '#' + hash : '');
  };
  let html = readFileSync(file, 'utf8');
  html = html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (m, attr, p) => `${attr}="${rel('/' + p)}"`);
  writeFileSync(file, html);
}
// Le préfixe _ est réservé par certains hébergeurs d'aperçu : _astro devient assets
import { renameSync } from 'node:fs';
renameSync('preview/_astro', 'preview/assets');
for (const file of walk('preview')) if (file.endsWith('.html')) writeFileSync(file, readFileSync(file, 'utf8').replace(/_astro\//g, 'assets/'));
console.log('preview/ prêt');
