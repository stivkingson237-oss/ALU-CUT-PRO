// Appliqué par Vercel au moment de la publication : le reste d'index.html (suivi DJI compris) ne change pas
const fs = require('fs');
let s = fs.readFileSync('index.html', 'utf8');
const avant = s.length;
s = s.replace(/\s*<option value="36000_qb">[^<]*<\/option>/, '');
s = s.replace(/\s*'36000_qb': \{ label[^\n]*/, '');
s = s.replace(/currentBarresMap\['PLATEAUX_VITRE'\] = totalSuperficieMm2 > 0[^\n]*;/,
  () => "currentBarresMap['PLATEAUX_VITRE'] = parseInt(document.getElementById('totalPlateaux').textContent.replace(/\\D/g, ''), 10) || 0;");
if (!s.includes('src="devis-plus.js"')) {
  const i = s.lastIndexOf('</body>');
  s = s.slice(0, i) + '<script src="devis-plus.js"></script>\n' + s.slice(i);
}
fs.writeFileSync('index.html', s);
console.log('index.html corrigé', avant, '->', s.length);
