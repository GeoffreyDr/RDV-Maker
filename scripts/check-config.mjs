// Liste les valeurs de configuration encore vides après le build.
import { readFileSync } from 'node:fs';
let src = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8');
// Le bloc promo n'est vérifié que s'il est actif
if (/active:\s*false/.test(src)) src = src.replace(/export const promo = \{[\s\S]*?\n\};/, '');
const todo = [];
src.split('\n').forEach((line, i) => {
  const m = line.match(/^\s*(\w+):\s*''/);
  if (m) {
    const prev = src.split('\n')[i - 1] || '';
    todo.push(`  - ${m[1]}${/RENSEIGNER/.test(prev + line) ? ' : à renseigner' : ''}`);
  }
});
if (todo.length) {
  console.log('\n⚠️  Valeurs encore vides dans src/config/site.ts :\n' + todo.join('\n') + '\n');
} else console.log('\n✅ Configuration complète.\n');
