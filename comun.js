{
// Número de WhatsApp en formato internacional, sin "+" ni espacios (p. ej. 5939XXXXXXXX).
// Decisión pendiente: mientras esté vacío, los botones llevan a la sección de contacto.
const WA = '';
const CORREO = 'contacto@kronolab.ai';
const MSG = 'Hola KronoLab, quiero un diagnóstico para decidir sobre ';

const wa = WA ? 'https://wa.me/' + WA + '?text=' + encodeURIComponent(MSG) : null;
for (const a of document.querySelectorAll('[data-wa]')) {
  if (wa) { a.href = wa; a.target = '_blank'; a.rel = 'noopener'; }
  else { a.href = a.dataset.wa || 'index.html#contacto'; }
}

const btn = document.querySelector('.menu');
const nav = document.getElementById('nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const abierto = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
}

const f = document.getElementById('form');
if (f) {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const err = document.getElementById('f-err');
    const faltan = [['f-nombre', 'su nombre'], ['f-empresa', 'la empresa'], ['f-correo', 'su correo']].filter(([id]) => !v(id)).map(([, n]) => n);
    if (faltan.length) { err.textContent = 'Falta ' + faltan.join(', ') + '.'; return; }
    if (!document.getElementById('f-acepto').checked) { err.textContent = 'Para enviar, marque que leyó el aviso de privacidad y acepta el uso de sus datos.'; return; }
    err.textContent = '';
    const cuerpo = [
      'Nombre: ' + v('f-nombre'),
      'Empresa: ' + v('f-empresa'),
      'Correo: ' + v('f-correo'),
      'WhatsApp: ' + v('f-wa'),
      '',
      'Decisión que necesito tomar:',
      v('f-decision'),
      '',
      'Aceptó el aviso de privacidad en el formulario del sitio: sí'
    ].join('\n');
    const url = 'mailto:' + CORREO + '?subject=' + encodeURIComponent('Diagnóstico KronoLab: ' + v('f-empresa')) + '&body=' + encodeURIComponent(cuerpo);
    location.href = url;
    document.getElementById('f-ok').classList.add('show');
  });
}

// Gráficos de los casos (mismos datos del sitio actual)
const pct = (v, u) => u === '%' ? v.toFixed(1).replace('.', ',') + ' %' : u === 'h' ? v.toFixed(1).replace('.', ',') + ' h' : '$' + v.toFixed(1).replace('.', ',') + ' k';
const rows = document.getElementById('rows');
if (rows) {
  const R = [
    {l: 'Órdenes a tiempo', s: 'SLA de 4 h hábiles, meta 90 %', a: 78.7, b: 97.2, max: 100, u: '%'},
    {l: 'Gran Guayaquil', s: '395 puntos', a: 80.3, b: 97.1, max: 100, u: '%'},
    {l: 'Península de Santa Elena', s: '25 puntos, a 2 h por carretera', a: 52.6, b: 99.4, max: 100, u: '%'},
    {l: 'Atraso del 5 % más lento', s: 'horas', a: 23.2, b: 3.9, max: 25, u: 'h'},
    {l: 'Costo mensual', s: 'miles de USD', a: 53.3, b: 57.0, max: 60, u: 'k'}
  ];
  rows.innerHTML = R.map(r => {
    const pa = r.a / r.max * 100, pb = r.b / r.max * 100, lo = Math.min(pa, pb), w = Math.abs(pb - pa);
    return `<div class="row"><div class="lab">${r.l}<small>${r.s}</small></div><div class="track" role="img" aria-label="${r.l}: de ${pct(r.a, r.u)} a ${pct(r.b, r.u)}"><span class="seg" style="left:${lo}%;width:${w}%"></span><i class="dot d0" style="left:${pa}%"></i><i class="dot d1" style="left:${pb}%"></i></div><div class="val">${pct(r.a, r.u)} → <b>${pct(r.b, r.u)}</b></div></div>`;
  }).join('');
}
const bars = document.getElementById('bars');
if (bars) {
  const V = [['Seguir y ampliar el centro en el año 3', 6.42, 1], ['Ampliar ya', 6.57], ['Seguir y pasar a Durán en el año 3', 7.48], ['Mudarse a Durán ya', 7.81], ['Tener los dos centros', 8.68]];
  const fm = v => '$' + v.toFixed(2).replace('.', ',') + ' M';
  bars.innerHTML = V.map(([n, v, b]) => `<div class="pv${b ? ' best' : ''}" role="listitem"><div class="lab">${n}${b ? '<small>Recomendación</small>' : ''}</div><div class="track2" aria-hidden="true"><div class="fill" style="width:${v / 9 * 100}%"></div></div><div class="val"><b>${fm(v)}</b></div></div>`).join('');
}
}
