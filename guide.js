// Путеводитель: карта, маршруты, места, каталог, отзывы, «спасибо».
// Нужны i18n.js (LANG, t) и Leaflet. Адрес приёмника отзывов — window.REVIEWS_URL.
const $ = (s, el = document) => el.querySelector(s);
const ROOT = document.body.dataset.root || '';
const COLORS = { see: '#d97706', eat: '#c2410c', stay: '#0e7490', other: '#64748b' };
const ICONS = { see: '★', eat: '🍽', stay: '🏝', other: '•' };
const GROUP_LAYER = g => (g === 'eat' ? 'eat' : g === 'stay' ? 'stay' : 'other');
const pick = o => (o && (o[LANG] || o.en)) || '';
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const gmaps = (n, t) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(n + ' ' + (t || '') + ' Jamaica');

// верхняя панель темнеет при прокрутке
addEventListener('scroll', () => { const b = $('.top'); if (b) b.classList.toggle('solid', scrollY > 40); });

/* ---------- карта ---------- */
function pinIcon(kind, big) {
  if (big) return L.divIcon({ className: '', html: `<div class="pin" style="background:${COLORS[kind]}"><span>${ICONS[kind]}</span></div>`, iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] });
  return L.divIcon({ className: '', html: `<div class="dot" style="background:${COLORS[kind]}"></div>`, iconSize: [12, 12], iconAnchor: [6, 6] });
}

function makeMap(el, center, zoom) {
  const map = L.map(el, { scrollWheelZoom: false }).setView(center || [18.15, -77.3], zoom || 9);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  map.on('focus', () => map.scrollWheelZoom.enable());
  return map;
}

function sightPopup(s) {
  return `<div class="pop">${s.img ? `<img src="${ROOT}${s.img}" alt="">` : ''}<b>${esc(s.n)}</b><span class="m">${esc(s.k)}${s.t ? ' · ' + esc(s.t) : ''}</span><br>${esc(pick(s.lead))}<br><a href="${ROOT}place/${s.s}/?lang=${LANG}">${t('read')}</a></div>`;
}

function placePopup(p) {
  let links = p.demo ? `<a href="${ROOT}demo/${p.s}/">${t('website')}</a>` : '';
  links += `<a href="${gmaps(p.n, p.t)}" target="_blank" rel="noopener">${t('map')}</a>`;
  if (p.ph) links += `<a href="tel:${p.ph}">${t('call')}</a>`;
  return `<div class="pop">${p.img ? `<img src="${ROOT}img/t/${p.img}" alt="">` : ''}<b>${esc(p.n)}</b><span class="m">${esc(p.k)}${p.t ? ' · ' + esc(p.t) : ''}</span><br>${links}</div>`;
}

/* ---------- главная ---------- */
async function initGuide() {
  const [G, P] = await Promise.all([fetch(ROOT + 'guide.json').then(r => r.json()), fetch(ROOT + 'places.json').then(r => r.json())]);
  const bySlug = Object.fromEntries(G.sights.map(s => [s.s, s]));
  const map = makeMap('map');
  const layers = { see: L.layerGroup(), eat: L.markerClusterGroup({ maxClusterRadius: 45 }), stay: L.markerClusterGroup({ maxClusterRadius: 45 }), other: L.markerClusterGroup({ maxClusterRadius: 45 }) };
  G.sights.forEach(s => L.marker([s.y, s.x], { icon: pinIcon('see', true), zIndexOffset: 1000 }).bindPopup(() => sightPopup(s)).addTo(layers.see));
  G.pins.forEach(p => L.marker([p.y, p.x], { icon: pinIcon('see') }).bindPopup(`<div class="pop"><b>${esc(p.n)}</b><span class="m">${esc(p.k)}${p.t ? ' · ' + esc(p.t) : ''}</span><br><a href="${gmaps(p.n, p.t)}" target="_blank" rel="noopener">${t('map')}</a></div>`).addTo(layers.see));
  P.forEach(p => { if (p.y) L.marker([p.y, p.x], { icon: pinIcon(GROUP_LAYER(p.g), !!p.demo) }).bindPopup(() => placePopup(p)).addTo(layers[GROUP_LAYER(p.g)]); });
  const on = { see: true, eat: true, stay: true, other: false };
  Object.keys(layers).forEach(k => on[k] && layers[k].addTo(map));
  const box = $('#layers');
  const drawLayers = () => {
    box.innerHTML = '';
    Object.keys(layers).forEach(k => {
      const b = document.createElement('button'); b.className = 'layer'; b.setAttribute('aria-pressed', on[k]);
      b.innerHTML = `<i style="background:${COLORS[k]}"></i>${t('l_' + k)}`;
      b.onclick = () => { on[k] = !on[k]; on[k] ? layers[k].addTo(map) : map.removeLayer(layers[k]); b.setAttribute('aria-pressed', on[k]); };
      box.append(b);
    });
  };

  // маршруты
  let routeLine = null;
  const drawRoutes = () => {
    const wrap = $('#routes-list'); wrap.innerHTML = '';
    G.routes.forEach(r => {
      const el = document.createElement('article'); el.className = 'route'; el.id = 'r-' + r.id;
      const cover = bySlug[r.cover];
      const stops = r.stops.map(s => bySlug[s]).filter(Boolean);
      el.innerHTML = `<div class="pic" style="background-image:url('${cover && cover.img ? ROOT + cover.img : ''}')"></div><div class="in">
        <h3>${esc(pick(r.title))}</h3><div class="m">${r.days} ${r.days > 1 ? t('days_n') : t('days')} · ${stops.length} ${t('stops')} · ~${r.km} ${t('km')}</div>
        <p style="margin:0">${esc(pick(r.text))}</p>
        <ol>${stops.map(s => `<li><a href="${ROOT}place/${s.s}/?lang=${LANG}">${esc(s.n)}</a></li>`).join('')}</ol>
        ${r.eat.length ? `<div class="eat">🍽 ${r.eat.map(e => e.demo ? `<a href="${ROOT}demo/${e.s}/">${esc(e.n)}</a>` : `<a href="${gmaps(e.n, e.t)}" target="_blank" rel="noopener">${esc(e.n)}</a>`).join(' · ')}</div>` : ''}
        <button class="btn green go">${t('show_route')}</button></div>`;
      $('.go', el).onclick = () => {
        if (routeLine) map.removeLayer(routeLine);
        const line = L.polyline(stops.map(s => [s.y, s.x]), { color: '#f2b632', weight: 5, dashArray: '8 8' });
        routeLine = L.featureGroup([line]);
        stops.forEach((s, i) => L.marker([s.y, s.x], { zIndexOffset: 2000, icon: L.divIcon({ className: '', html: `<div class="pin" style="background:#0f3d2e"><span style="color:#fff;font-weight:700">${i + 1}</span></div>`, iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] }) }).bindPopup(() => sightPopup(s)).addTo(routeLine));
        routeLine.addTo(map);
        document.querySelectorAll('.route').forEach(x => x.classList.toggle('on', x === el));
        $('#map').scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => map.fitBounds(line.getBounds(), { padding: [40, 40] }), 400);
      };
      wrap.append(el);
    });
  };

  // места с историей
  const drawSights = () => {
    const wrap = $('#sights-list'); wrap.innerHTML = '';
    G.sights.forEach(s => {
      const a = document.createElement('a'); a.className = 'sight'; a.href = `${ROOT}place/${s.s}/?lang=${LANG}`;
      if (s.img) a.style.backgroundImage = `url('${ROOT}${s.img}')`;
      a.innerHTML = `<div class="in"><div class="m">${esc(s.k)}${s.t ? ' · ' + esc(s.t) : ''}</div><h3>${esc(s.n)}</h3><p>${esc(pick(s.lead))}</p></div>`;
      wrap.append(a);
    });
  };

  catalog(P);
  const all = () => { drawLayers(); drawRoutes(); drawSights(); };
  all();
  document.addEventListener('langchange', all);
}

/* ---------- каталог мест ---------- */
function catalog(all) {
  const GROUPS = { eat: ['#c2410c', '🍽'], stay: ['#0e7490', '🏝'], beauty: ['#be185d', '✂'], auto: ['#475569', '🔧'], health: ['#15803d', '✚'], active: ['#7c3aed', '⛵'], shop: ['#a16207', '🛍'] };
  let shown = 0, group = '';
  const PAGE = 60, norm = s => (s || '').toLowerCase();
  const card = p => {
    const [c, icon] = GROUPS[p.g] || GROUPS.shop;
    const a = document.createElement('article'); a.className = 'card'; a.style.setProperty('--c', c);
    a.innerHTML = (p.img ? `<div class="pic" style="background-image:url(${ROOT}img/t/${p.img})"></div>` : '') + (p.demo ? `<span class="badge">${t('new_site')}</span>` : '') + '<h3></h3><div class="m"></div><div class="links"></div>';
    $('h3', a).textContent = p.n;
    $('.m', a).textContent = icon + ' ' + p.k + (p.t ? ' · ' + p.t : '');
    const L2 = $('.links', a);
    if (p.demo) L2.insertAdjacentHTML('beforeend', `<a href="${ROOT}demo/${p.s}/">${t('website')}</a>`);
    L2.insertAdjacentHTML('beforeend', `<a href="${gmaps(p.n, p.t)}" target="_blank" rel="noopener">${t('map')}</a>`);
    if (p.ph) L2.insertAdjacentHTML('beforeend', `<a href="tel:${p.ph}">${t('call')}</a>`);
    return a;
  };
  const filtered = () => { const q = norm($('#q').value), tw = $('#town').value; return all.filter(p => (!group || p.g === group) && (!tw || p.t === tw) && (!q || norm(p.n + ' ' + p.k + ' ' + p.t).includes(q))); };
  const render = reset => {
    const f = filtered();
    if (reset) { $('#list').innerHTML = ''; shown = 0; }
    f.slice(shown, shown + PAGE).forEach(p => $('#list').append(card(p)));
    shown = Math.min(shown + PAGE, f.length);
    $('#count').textContent = f.length.toLocaleString(LANG) + ' ' + t('n_places');
    $('#more').hidden = shown >= f.length;
  };
  const towns = [...new Set(all.map(p => p.t).filter(Boolean))].sort();
  towns.forEach(tw => { const o = document.createElement('option'); o.value = o.textContent = tw; $('#town').append(o); });
  const chips = () => {
    $('#chips').innerHTML = '';
    const mk = (k, label) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = label; b.setAttribute('aria-pressed', k === group); b.onclick = () => { group = k; document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b)); render(true); }; return b; };
    $('#chips').append(mk('', t('all')));
    Object.entries(GROUPS).forEach(([k, [, icon]]) => $('#chips').append(mk(k, icon + ' ' + t('g_' + k))));
  };
  $('#q').oninput = () => render(true); $('#town').onchange = () => render(true); $('#more').onclick = () => render(false);
  chips(); render(true);
  document.addEventListener('langchange', () => { chips(); render(true); });
}

/* ---------- страница места ---------- */
function initPlace() {
  const d = JSON.parse($('#place-data').textContent);
  const map = makeMap('pmap', [d.y, d.x], 13);
  L.marker([d.y, d.x], { icon: pinIcon('see', true) }).addTo(map);
  (d.near || []).forEach(p => p.y && L.marker([p.y, p.x], { icon: pinIcon(p.layer, !!p.demo) }).bindPopup(`<div class="pop"><b>${esc(p.n)}</b><span class="m">${esc(p.k)}</span></div>`).addTo(map));
}

/* ---------- отзывы ---------- */
function initReviews() {
  const box = $('#reviews'); if (!box) return;
  const url = window.REVIEWS_URL, place = box.dataset.place || '';
  if (!url) { box.closest('section').hidden = true; return; }
  const list = $('.notes', box);
  const when = iso => { try { return new Date(iso).toLocaleDateString(LANG, { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } };
  const load = () => fetch(url + (place ? '?place=' + encodeURIComponent(place) : '')).then(r => r.json()).then(d => {
    list.innerHTML = '';
    if (!d.reviews || !d.reviews.length) { list.innerHTML = `<div class="note" data-t="no_reviews">${t('no_reviews')}</div>`; return; }
    d.reviews.forEach(r => {
      const n = document.createElement('div'); n.className = 'note';
      n.innerHTML = `<span class="who"></span><span class="when">${when(r.time)}</span>${!place && r.place && r.place !== 'guide' ? `<a class="where" href="${ROOT}place/${encodeURIComponent(r.place)}/">→ ${esc(r.place.replace(/-/g, ' '))}</a>` : ''}<p></p>`;
      $('.who', n).textContent = r.name || t('guest'); $('p', n).textContent = r.text;
      list.append(n);
    });
  }).catch(() => {});
  $('form', box).onsubmit = e => {
    e.preventDefault();
    const f = e.target, msg = $('.msg', f), btn = $('button', f);
    btn.disabled = true;
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ name: f.name.value, text: f.text.value, place: place || 'guide', lang: LANG, hp: f.website.value }) })
      .then(r => r.json()).then(r => {
        if (!r.ok) throw new Error(r.error);
        msg.textContent = r.status === 'pending' ? t('sent_pending') : t('sent_ok');
        f.text.value = ''; load();
      }).catch(() => { msg.textContent = t('sent_err'); }).finally(() => { btn.disabled = false; });
  };
  load();
}

/* ---------- поделиться ---------- */
function initShare() {
  document.querySelectorAll('[data-share]').forEach(b => b.onclick = async () => {
    const data = { title: document.title, url: location.href.split('?')[0] };
    if (navigator.share) { try { await navigator.share(data); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(data.url); b.textContent = t('copied'); } catch (e) {}
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if ($('#map')) initGuide();
  if ($('#pmap')) initPlace();
  initReviews(); initShare();
});
