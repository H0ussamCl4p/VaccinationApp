import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

const root = join(process.cwd(), 'build');
let hits = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full);
    else if (/\.(js|mjs|cjs|css|html)$/.test(entry)) {
      const txt = readFileSync(full, 'utf8');
      const patterns = [/eval\(/g, /new Function\(/g, /setTimeout\(\s*['"`]/g, /setInterval\(\s*['"`]/g];
      patterns.forEach(p => {
        let m;
        while ((m = p.exec(txt))) {
          hits.push({ file: full.replace(root, ''), index: m.index, pattern: p.toString() });
        }
      });
    }
  }
}

try {
  walk(root);
  if (!hits.length) {
    console.log('scan-eval: No eval/new Function/string timer patterns found in build output.');
  } else {
    console.log('scan-eval: Potential unsafe patterns found:');
    hits.slice(0, 200).forEach(h => console.log(`${h.pattern} -> ${h.file} @${h.index}`));
    if (hits.length > 200) console.log(`...and ${hits.length - 200} more`);
    process.exitCode = 1;
  }
} catch (e) {
  console.error('scan-eval: Error scanning build directory:', e.message);
  process.exitCode = 2;
}
