// Typographie française : espace insécable avant : ; ? ! » et après «, dans le texte des pages générées.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const NB = ' ', NNB = ' ';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const fix = (t) => t.replace(/ ([:»])/g, NB + '$1').replace(/ ([;?!])/g, NNB + '$1').replace(/« /g, '«' + NB);
let n = 0;
for (const file of walk('dist')) {
  const html = readFileSync(file, 'utf8');
  const out = html.replace(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)|>([^<]+)</g, (m, raw, text) => raw ? raw : '>' + fix(text) + '<');
  if (out !== html) { writeFileSync(file, out); n++; }
}
console.log(`Typographie française appliquée à ${n} pages.`);
