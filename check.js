// Checks the built site: every local link, image and #anchor must exist. Run: node check.js
const fs = require('fs'), D = __dirname + '/_site/', bad = [];
const pages = fs.readdirSync(D).filter(f => f.endsWith('.html') && f !== 'tactic-finder-app.html');
for (const f of pages) {
  const h = fs.readFileSync(D + f, 'utf8');
  for (const m of h.matchAll(/(?:href|src)="([^"]*)"/g)) {
    const u = m[1]; if (/^(https?:|mailto:)/.test(u)) continue;
    const [file, hash] = u.split('#'), t = file.split('?')[0] || f;
    if (!fs.existsSync(D + t)) bad.push(f + ' -> ' + u); else if (hash && !fs.readFileSync(D + t, 'utf8').includes(`id="${hash}"`)) bad.push(f + ' -> ' + u + ' (no such section)');
  }
  if (/undefined|\[object/.test(h)) bad.push(f + ': unfinished text');
}
console.log(bad.length ? bad.join('\n') : `All local links work on ${pages.length} pages`); process.exit(bad.length ? 1 : 0);
