(function () {
  const $ = id => document.getElementById(id);
  const e = v => String(v || '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const lire = (k, d) => localStorage.getItem(k) || d;
  let couleur = '#e8891c';
  function couleurLogo() {
    const src = (window.ENT || {}).logo; if (!src) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = c.height = 40;
      const x = c.getContext('2d'); x.drawImage(img, 0, 0, 40, 40);
      const p = x.getImageData(0, 0, 40, 40).data, n = {};
      for (let i = 0; i < p.length; i += 4) {
        const [r, g, b, a] = p.slice(i, i + 4);
        if (a < 200 || Math.max(r, g, b) - Math.min(r, g, b) < 40) continue;
        const k = [r, g, b].map(v => v >> 5).join(); const t = n[k] || (n[k] = [0, 0, 0, 0]);
        t[0] += r; t[1] += g; t[2] += b; t[3]++;
      }
      const t = Object.values(n).sort((a, b) => b[3] - a[3])[0]; if (!t) return;
      let rgb = t.slice(0, 3).map(v => v / t[3]);
      const lum = .299 * rgb[0] + .587 * rgb[1] + .114 * rgb[2];
      if (lum > 150) rgb = rgb.map(v => v * 150 / lum);
      couleur = 'rgb(' + rgb.map(Math.round) + ')';
    };
    img.src = src;
  }
  // 4 modèles visibles dans Général, sous le logo
  const choix = document.createElement('div'), C4 = '#e8891c';
  const vignettes = [['Courbe', `linear-gradient(115deg,#fff 40%,${C4} 40% 50%,#222 50%)`], ['Sobre', `linear-gradient(#17233f,#17233f) bottom/100% 30% no-repeat,#fff`], ['Vagues', `radial-gradient(circle at 20% 0,#e33 35%,#fc4 55%,#fff 56%)`], ['Angles', `linear-gradient(120deg,#fff 40%,#2a1b12 40%)`]];
  choix.innerHTML = '<p>Modèle de devis</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + vignettes.map((v, i) => `<button type="button" data-m="${i + 1}" style="padding:4px;background:#fff;color:#111;border-radius:8px"><span style="display:block;height:110px;background:#fff"><span style="display:block;height:35%;background:${v[1]}"></span><span style="display:block;height:7%;margin:10% 8%;background:${i === 1 ? '#17233f' : C4}"></span><span style="display:block;height:25%;margin:0 8%;background:repeating-linear-gradient(#ccc 0 1px,#fff 1px 7px)"></span></span>${v[0]}</button>`).join('') + '</div><input id="dvSocial" maxlength="60" placeholder="Nom sur les réseaux (sous l’en-tête)">';
  $('entLogoFile').parentElement.appendChild(choix);
  const marquer = () => choix.querySelectorAll('[data-m]').forEach(b => { b.style.border = b.dataset.m === lire('acp_modele', '1') ? '4px solid #ff8a14' : '4px solid transparent'; });
  choix.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { localStorage.setItem('acp_modele', b.dataset.m); marquer(); couleurLogo(); if (window.updatePdfPreview) updatePdfPreview(); });
  $('dvSocial').value = lire('acp_social', ''); $('dvSocial').onchange = () => localStorage.setItem('acp_social', $('dvSocial').value);
  marquer();
  const avant = window.buildPdfHtml;
  window.buildPdfHtml = function () {
    const d = document.createElement('template'); d.innerHTML = avant();
    const r = d.content.firstElementChild, E = window.ENT || {}, m = lire('acp_modele', '1'), C = couleur, N = '#222';
    const logo = E.logo ? '<img src="' + e(E.logo) + '" alt="" style="max-height:70px;max-width:100%;background:#fff;border-radius:6px">' : '';
    const infos = '<div style="font-weight:800;font-size:1.1rem">' + e(E.nom || 'ALU CUT PRO') + '</div><div style="font-size:.8rem">' + (E.tel ? 'Tél : ' + e(E.tel) : '') + '</div>';
    const titre = '<div style="font-weight:900;font-size:1.8rem">' + (lire('acp_lang', 'fr') === 'en' ? 'QUOTE' : 'DEVIS') + '</div>';
    const rang = (fond, g, dr, css) => '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px;background:' + fond + ';' + (css || '') + '"><div style="max-width:45%">' + g + '</div><div style="text-align:right">' + dr + '</div></div>';
    const tetes = {
      1: rang(`linear-gradient(115deg,#fff 42%,${C} 42%,${C} 50%,${N} 50%)`, logo, '<div style="color:#fff">' + titre + infos + '</div>', 'border-radius:0 0 0 40px'),
      2: '<div style="height:8px;width:30%;margin:auto;background:' + C + '"></div>' + rang('#fff', titre + infos, logo, 'border-bottom:4px solid #17233f'),
      3: '<div style="height:28px;background:linear-gradient(90deg,' + C + ',#ffd56b);border-radius:0 0 60% 30%"></div>' + rang('#fff', logo, infos) + '<div style="text-align:center">' + titre + '</div>',
      4: rang(`linear-gradient(120deg,#fff 40%,#2a1b12 40%)`, logo, `<div style="background:${C};color:#fff;padding:0 10px">${titre}</div><div style="color:#fff">${infos}</div>`) + '<div style="height:10px;width:35%;background:' + C + '"></div>'
    };
    const social = lire('acp_social', '').trim();
    r.firstElementChild.outerHTML = '<div style="-webkit-print-color-adjust:exact;print-color-adjust:exact;color:#111">' + tetes[m] + (social ? '<div style="text-align:center;font-size:.8rem;padding:6px;color:' + C + '">' + e(social) + '</div>' : '') + '</div>';
    r.querySelectorAll('h2').forEach(h => { if (h.nextElementSibling) h.nextElementSibling.remove(); h.remove(); });
    const t = m === '2' ? '#17233f' : C;
    r.querySelectorAll('thead tr, tfoot tr').forEach(x => { x.style.background = t; x.style.color = '#fff'; });
    r.querySelectorAll('tfoot td').forEach(x => { x.style.color = '#fff'; });
    r.insertAdjacentHTML('beforeend', '<div style="height:18px;margin-top:20px;background:linear-gradient(110deg,' + C + ' 45%,' + N + ' 45%);' + (m === '3' ? 'border-radius:60% 30% 0 0' : '') + '"></div>');
    return d.innerHTML;
  };
  // Prix des plateaux : grille déroulante dans la partie Vitre
  const CLES = [['vitreFen_prix', 'D — 160×225', 24000], ['vitreFen_vip_prix', 'VIP — 320×225', 48000], ['vitreFen_q_prix', '1/4 A — 112,5×160', 10500]];
  const recalculer = () => $('vitreType').dispatchEvent(new Event('change'));
  const grille = document.createElement('details');
  grille.innerHTML = '<summary>Prix des plateaux (FCFA)</summary>' + CLES.map(([k, n]) => '<label style="display:block">' + n + '<input type="number" min="0" data-k="' + k + '"></label>').join('') + '<button type="button">Sauvegarder les prix</button>';
  $('vitreType').parentElement.appendChild(grille);
  let sauve = {}; try { sauve = JSON.parse(lire('acp_prix_plateaux', '{}')); } catch (x) {}
  const appliquer = () => { Object.assign(window._prixState || (window._prixState = {}), sauve); recalculer(); };
  grille.querySelectorAll('input').forEach(i => { i.value = sauve[i.dataset.k] ?? CLES.find(c => c[0] === i.dataset.k)[2]; });
  grille.querySelector('button').onclick = () => {
    grille.querySelectorAll('input').forEach(i => { sauve[i.dataset.k] = Math.max(0, Number(i.value) || 0); });
    localStorage.setItem('acp_prix_plateaux', JSON.stringify(sauve)); appliquer(); acpToast('Prix enregistrés');
  };
  // Même nombre de plateaux dans Vitre, Prix et PDF
  let dernier = '';
  new MutationObserver(() => { const v = $('totalPlateaux').textContent; if (v !== dernier) { dernier = v; recalculer(); } }).observe($('totalPlateaux'), { childList: true, characterData: true, subtree: true });
  appliquer(); couleurLogo();
})();
