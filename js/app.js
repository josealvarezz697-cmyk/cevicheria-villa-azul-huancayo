'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const L = f => 'img/' + encodeURI(f);                       // imágenes propias (carpeta /img)
const U = (id, w = 500) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80`; // imágenes de la red
const LOGO = L('logo_cevicheria2.jpg');
const money = n => 'S/ ' + n.toFixed(2);
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TIEMPO = { individual: 10, especial: 15, combo: 15, guarnicion: 4, bebida: 2 }; // minutos
const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
                set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
                del: k => { try { localStorage.removeItem(k); } catch {} } };

/* ================= CARTA (id, nombre, descripción, precio, imagen, categoría de tiempo, etiqueta) ================= */
const SEC = [
  { k: 'platos', id: 'carta', t: 'Platos individuales y entradas', items: [
    ['p1', 'Ceviche Clásico P.', 'Pescado fresco del día con limón sutil y ají limo.', 13, L('cevicehe_de_pescado.jpg'), 'individual'],
    ['p2', 'Ceviche Pota', 'Trozos selectos de pota marinados al estilo tradicional.', 17, L('ceviche_ de_pota.jpg'), 'individual'],
    ['p3', 'Ceviche Mixto', 'Combinación perfecta de pescado y mariscos frescos.', 17, L('ceviche-mixto.jpg'), 'especial'],
    ['p4', 'Leche de Tigre Simple', 'Concentrado potente de jugo de ceviche con pescado.', 10, L('leche_de_tigre_simple.webp'), 'individual'],
    ['p5', 'Leche de Tigre Especial', 'Con trozos generosos de mariscos y chicharrón.', 12, L('leche_de_tigre_especial.jpg'), 'especial'],
    ['p6', 'Chilcano de Pescado', 'Caldo concentrado de pescado con hierbas y toque de kión.', 6, L('Chilcano-de-pescado.webp'), 'individual'],
    ['p7', 'Chicharrón de Pescado', 'Filetes marinados, empanizados y fritos con yuca.', 14, L('Chicharron-de-pescado.jpg'), 'especial'],
    ['p8', 'Chicharrón de Pota', 'Aros y tiras crujientes de pota con yuca y tártara.', 14, L('chicharron de pota.jpg'), 'especial'],
    ['p9', 'Chicharrón Mixto', 'Surtido crujiente de pescado, pota y mariscos.', 18, L('chicahrron-mixto.webp'), 'especial'],
    ['p10', 'Chaufa de Pescado', 'Arroz salteado al wok con pescado y toque oriental.', 13, L('chaufa-de-pescado.jpg'), 'especial'],
    ['p11', 'Arroz Chaufa de Mariscos', 'Arroz salteado al wok con surtido de mariscos.', 16, L('arroz-chaufa-de-mariscos.webp'), 'especial'],
    ['p12', 'Arroz con Mariscos', 'Arroz aderezado con ajíes peruanos y mariscos.', 18, L('arroz-con-mariscos_800x534.webp'), 'especial'] ] },
  { k: 'combos', id: 'combos', t: 'Duos y trios · Combos Villa Azul', items: [
    ['c1', 'Duo Marino Clásico', 'Ceviche de pescado + leche de tigre jr. + chilcano jr. + refresco.', 17, L('leche_de_tigre_especial.jpg'), 'combo', 'Combo 1'],
    ['c2', 'Chaufa y Leche de Tigre', 'Chaufa de pescado + leche de tigre jr. + ceviche jr. + refresco.', 17, L('chaufa-de-pescado.jpg'), 'combo', 'Combo 2'],
    ['c3', 'Arroz con Mariscos Supremo', 'Arroz con mariscos + leche de tigre jr. + ceviche jr. + refresco.', 18, L('arroz-con-mariscos_800x534.webp'), 'combo', 'Combo 3'],
    ['c4', 'Trío Marino Villa Azul', 'Ceviche de pescado + arroz con mariscos + chicharrón.', 22, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBIIOQrZ3CHwzH3Ioq9-A3764lcCPjXesyk56Zlr-kUb917eKdUhJ_Fjg&s=10', 'combo', 'Trío'] ] },
  { k: 'guarniciones', id: 'guarniciones', t: 'Guarniciones y adicionales', items: [
    ['g1', 'Porción de Arroz', 'Arroz blanco graneado al punto.', 3, L('porcio-de-arroz.webp'), 'guarnicion'],
    ['g2', 'Porción de Yuca', 'Yucas sancochadas y doradas.', 3, L('yucas-fritas.webp'), 'guarnicion'],
    ['g3', 'Porción de Camote', 'Camote glaseado tradicional.', 3, L('camote-porcion.webp'), 'guarnicion'] ] },
  { k: 'bebidas', id: 'bebidas', t: 'Bebidas, gaseosas y cervezas', sub: 'Chicha morada y maracuyá artesanal', items: [
    ['b1', 'Chicha Morada (1 litro)', 'Jarra tradicional de chicha morada.', 7, L('chicha1L.webp'), 'bebida'],
    ['b2', 'Chicha Morada (1/2 litro)', 'Medio litro de chicha morada.', 3.5, L('chichamediol.jpg'), 'bebida'],
    ['b3', 'Maracuyá (1 litro)', 'Jarra de maracuyá artesanal.', 8, L('marcuya1l.jpg'), 'bebida'],
    ['b4', 'Maracuyá (1/2 litro)', 'Medio litro de maracuyá artesanal.', 4, L('maracuyamediol.jpg'), 'bebida'] ] },
  { k: 'bebidas', sub: 'Gaseosas (Inca Kola / Coca Cola)', items: [
    ['s1', 'Coca Cola personal (296 ml)', 'Botella de vidrio personal.', 2, L('coca-personal.jpg'), 'bebida'],
    ['s2', 'Inca Kola personal (296 ml)', 'Botella de vidrio personal.', 2, L('inca-personal.jpg'), 'bebida'],
    ['s3', 'Coca Cola Pirañita', 'Presentación pequeña de bolsillo.', 1, L('coca-piranita.jpg'), 'bebida'],
    ['s4', 'Inca Kola Pirañita', 'Presentación pequeña de bolsillo.', 1, L('inca-piranita.webp'), 'bebida'],
    ['s5', 'Inca Kola Gordita', 'Presentación mediana ideal.', 4, L('inca-kola-gordita.jpg'), 'bebida'],
    ['s6', 'Coca Cola de 1 litro', 'Botella familiar de 1 litro.', 6, L('coca1L.jpg'), 'bebida'],
    ['s7', 'Inca Kola de 1 litro', 'Botella familiar de 1 litro.', 6, L('INCA1L.webp'), 'bebida'],
    ['s8', 'Coca Cola de 2.5 litros', 'Botella familiar grande.', 10, L('COCA2.5L.jpg'), 'bebida'],
    ['s9', 'Inca Kola de 2.5 litros', 'Botella familiar grande.', 10, L('INCA2.5L.webp'), 'bebida'] ] },
  { k: 'bebidas', sub: 'Cervezas nacionales (620 ml)', items: [
    ['v1', 'Cristal (620 ml)', 'Cerveza helada de 620 ml.', 8, L('CRISTAL.webp'), 'bebida'],
    ['v2', 'Pilsen Callao (620 ml)', 'Cerveza helada de 620 ml.', 9, L('PILSEN.jpg'), 'bebida'],
    ['v3', 'Cuzqueña (620 ml)', 'Cerveza helada de 620 ml.', 9, L('CUZQUEÑA.webp'), 'bebida'] ] }
];
const ALL = {};
SEC.forEach(s => s.items.forEach(([id, name, , price, img, cat]) => ALL[id] = { id, name, price, img, cat, k: s.k }));
window.fb = img => { img.onerror = null; img.src = LOGO; img.classList.add('is-fallback'); }; // si falla una imagen

function card([id, name, desc, price, img, cat, badge]) {
  return `<article class="card3d${badge ? ' is-combo' : ''}"><div class="card3d__in">
    <div class="card__img"><img src="${img}" alt="${name}" loading="lazy" onerror="fb(this)"></div>
    <div class="card__body">${badge ? `<span class="badge-oro">${badge}</span>` : ''}<h4>${name}</h4><p>${desc}</p>
      <div class="card__foot"><span class="price">${money(price)}</span><button class="add" data-id="${id}">${badge ? 'Pedir combo' : 'Agregar'}</button></div></div></div></article>`;
}
$('#menu').innerHTML = SEC.map(s => `<section class="menu-sec reveal"${s.id ? ` id="${s.id}"` : ''} data-k="${s.k}">
  ${s.t ? `<header><h3>${s.t}</h3></header>` : ''}${s.sub ? `<h4 class="sub">${s.sub}</h4>` : ''}
  <div class="grid">${s.items.map(card).join('')}</div></section>`).join('');

$('#chips').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  $$('.chip').forEach(c => c.classList.toggle('on', c === b));
  $$('.menu-sec[data-k]').forEach(s => s.hidden = b.dataset.f !== 'all' && s.dataset.k !== b.dataset.f);
});

/* Filtro de la carta: ayuda para que los enlaces del menú funcionen aunque haya un filtro activo */
const resetFiltro = () => $('.chip[data-f="all"]').click();
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
  const t = document.querySelector(a.getAttribute('href')); if (t && t.hidden) resetFiltro();
});

/* ================= TOASTS ================= */
function showToast(title, msg, bg = 'bg-dark') {
  const box = $('#toastContainer'), id = 't' + Date.now() + Math.floor(Math.random() * 99);
  box.insertAdjacentHTML('beforeend', `<div id="${id}" class="toast align-items-center text-white ${bg} border-0 shadow-lg" role="alert"><div class="d-flex"><div class="toast-body"><b>${title}</b> ${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>`);
  const el = document.getElementById(id); new bootstrap.Toast(el, { delay: 3600 }).show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}

/* ================= NAVEGACIÓN ================= */
const nav = $('#nav'), links = $$('#navLinks a'), ink = $('.nav__ink'), fade = $('#fadeTop'), heroEl = $('#inicio');
function moveInk() { const a = $('#navLinks a.is-active'); if (!a) return; ink.style.setProperty('--x', a.offsetLeft + 14 + 'px'); ink.style.setProperty('--w', a.offsetWidth - 28 + 'px'); }
function setActive(h) { links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === h)); moveInk(); }
const SPY = { '#guarniciones': '#carta' };
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const h = '#' + e.target.id; setActive(SPY[h] || h); } }), { rootMargin: '-40% 0px -55% 0px' });
['inicio', 'carta', 'guarniciones', 'combos', 'bebidas', 'experiencias', 'contacto'].forEach(id => { const el = document.getElementById(id); el && spy.observe(el); });
function onScroll() {
  nav.classList.toggle('is-solid', scrollY > 30);
  fade.classList.toggle('on', scrollY > heroEl.offsetHeight - 150);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
addEventListener('resize', moveInk); document.fonts && document.fonts.ready.then(moveInk); moveInk();
$('#burger').addEventListener('click', e => { const o = $('#navLinks').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });
links.forEach(a => a.addEventListener('click', () => { $('#navLinks').classList.remove('open'); $('#burger').setAttribute('aria-expanded', false); }));
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .05 });
$$('.reveal').forEach(el => rv.observe(el));

/* ================= HERO: ANILLO 3D ================= */
(function () {
  const stage = $('#stage'), ring = $('#ring'), ids = ['p1', 'p3', 'p7', 'c3', 'p5', 'p9'], N = ids.length, step = 360 / N;
  ring.innerHTML = ids.map(id => `<div class="plate"><div class="plate__in"><img src="${ALL[id].img}" alt="${ALL[id].name}" draggable="false" onerror="fb(this)"></div></div>`).join('');
  $('#ringDots').innerHTML = ids.map((id, i) => `<button data-i="${i}" aria-label="${ALL[id].name}"></button>`).join('');
  const plates = $$('.plate', ring), dots = $$('#ringDots button');
  let ang = 0, R = 300, front = -1, timer, drag = null;
  function layout() { R = Math.min(stage.clientWidth * .4, 350); plates.forEach((p, i) => p.style.transform = `rotateY(${i * step}deg) translateZ(${R}px)`); paint(); }
  function paint() {
    ring.style.transform = `translateZ(${-R}px) rotateX(-10deg) rotateY(${-ang}deg)`;
    let best = 0, bd = 999;
    plates.forEach((p, i) => {
      const dist = Math.abs(((i * step - ang) % 360 + 540) % 360 - 180);
      p.style.opacity = (.3 + .7 * Math.max(0, 1 - dist / 150)).toFixed(2);
      if (dist < bd) { bd = dist; best = i; }
    });
    plates.forEach((p, i) => p.classList.toggle('is-front', i === best));
    dots.forEach((d, i) => d.classList.toggle('on', i === best));
    if (best !== front) { front = best; const it = ALL[ids[best]]; $('#ringName').textContent = it.name; $('#ringPrice').textContent = money(it.price); }
  }
  const snap = n => { ang = Math.round(ang / step + n) * step; paint(); };
  function goTo(i) { const cur = Math.round(ang / step); let d = (((i - cur) % N) + N) % N; if (d > N / 2) d -= N; ang = (cur + d) * step; paint(); }
  const restart = () => { clearInterval(timer); if (!REDUCE) timer = setInterval(() => snap(1), 3800); };
  $('#ringNext').onclick = () => { snap(1); restart(); }; $('#ringPrev').onclick = () => { snap(-1); restart(); };
  $('#ringDots').onclick = e => { const b = e.target.closest('button'); if (b) { goTo(+b.dataset.i); restart(); } };
  $('#ringAdd').onclick = e => addToCart(ids[front], e.currentTarget);
  stage.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; drag = { x: e.clientX, a: ang }; ring.classList.add('dragging'); clearInterval(timer); stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', e => {
    if (drag) { ang = drag.a - (e.clientX - drag.x) * .45; paint(); }
    else if (!REDUCE && e.pointerType === 'mouse') { const r = stage.getBoundingClientRect(); stage.style.transform = `rotateX(${(((e.clientY - r.top) / r.height) - .5) * -6}deg) rotateY(${(((e.clientX - r.left) / r.width) - .5) * 8}deg)`; }
  });
  const end = () => { if (!drag) return; drag = null; ring.classList.remove('dragging'); snap(0); restart(); };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
  addEventListener('keydown', e => { if (e.target.closest('input,textarea,.modal')) return; if (e.key === 'ArrowRight' && scrollY < innerHeight) snap(1); if (e.key === 'ArrowLeft' && scrollY < innerHeight) snap(-1); });
  addEventListener('resize', layout); layout(); restart();
  if (!REDUCE) $('#bubbles').innerHTML = Array.from({ length: 16 }, () => { const s = 8 + Math.random() * 30;
    return `<i style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 15}s;--dx:${(Math.random() - .5) * 80}px"></i>`; }).join('');
})();

/* ================= SESIÓN (cliente / administrador) ================= */
const ADMIN = { emails: ['cevicheria@gmail.com'], nombre: 'cevicheriavillaazul', passes: ['cevicheria44.,', 'cevicheria44.', 'cevicheria44'] };
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').toLowerCase();
let sesion = store.get('va_sesion');
if (sesion && sesion.v !== 3) { sesion = null; store.del('va_sesion'); }
let carrito = [];
const esAdmin = () => !!sesion && sesion.rol === 'admin';
const modal = id => bootstrap.Modal.getOrCreateInstance(document.getElementById(id));

function paintSesion() {
  const on = !!sesion;
  $('#acctWrap').classList.toggle('on', on); if (!on) $('#acctWrap').classList.remove('open');
  $('#admWrap').classList.toggle('d-none', !esAdmin());
  document.body.classList.toggle('is-admin', esAdmin());
  $('#rowPrueba').hidden = !esAdmin();
  $('#acctHello').textContent = on ? 'Hola, ' + sesion.nombre.split(' ')[0] : '';
  $('#btnLogin').setAttribute('aria-label', on ? 'Mi cuenta' : 'Iniciar sesión');
  if (P) tick();
}
function salir() { sesion = null; store.del('va_sesion'); carrito = []; cartCount(); paintSesion(); showToast('Sesión cerrada:', 'te esperamos pronto.'); }
$('#btnSalir').onclick = $('#admOut').onclick = salir;
$('#btnLogin').onclick = () => { if (!sesion) modal('registroModal').show(); else $('#acctWrap').classList.toggle('open'); };
document.addEventListener('click', e => { if (!e.target.closest('#acctWrap')) $('#acctWrap').classList.remove('open'); });
$('#formRegistro').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#nombreUsuario').value.trim(), em = $('#emailUsuario').value.trim().toLowerCase(), pw = $('#passUsuario').value.trim();
  if (!n) return;
  if (ADMIN.emails.includes(em)) {
    if (!ADMIN.passes.includes(pw) || norm(n) !== ADMIN.nombre) return showToast('Credenciales incorrectas:', 'revisa nombre y apellido, correo y contraseña.', 'bg-danger');
    sesion = { nombre: 'Cevichería Villa Azul', rol: 'admin', v: 3 };
  } else sesion = { nombre: n, rol: 'cliente', v: 3 };
  store.set('va_sesion', sesion); paintSesion(); modal('registroModal').hide(); e.target.reset();
  showToast('Bienvenido:', esAdmin() ? 'sesión de administrador iniciada.' : `Hola, ${sesion.nombre.split(' ')[0]}.`, 'bg-success');
  if (carrito.length) setTimeout(() => { updateCartUI(); modal('carritoModal').show(); }, 500);
});

/* ================= CARRITO ================= */
function cartCount() { $('#cartCount').textContent = carrito.reduce((s, i) => s + i.quantity, 0); }
function addToCart(id, btn) {
  const p = ALL[id]; if (!p) return;
  const ex = carrito.find(i => i.id === id);
  ex ? ex.quantity++ : carrito.push({ id, name: p.name, price: p.price, quantity: 1, categoria: p.cat, k: p.k });
  cartCount();
  const cb = $('#btnCarrito'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
  if (!REDUCE && btn) {
    const a = btn.getBoundingClientRect(), b = cb.getBoundingClientRect();
    const f = Object.assign(document.createElement('img'), { src: p.img, className: 'fly' }); f.onerror = () => { f.src = LOGO; };
    f.style.left = a.left + 'px'; f.style.top = a.top + 'px'; document.body.appendChild(f);
    requestAnimationFrame(() => { f.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(.2)`; f.style.opacity = .2; });
    setTimeout(() => f.remove(), 850);
  }
  showToast('Agregado:', p.name);
}
document.addEventListener('click', e => { const b = e.target.closest('.add[data-id]'); if (b) addToCart(b.dataset.id, b); });
function updateCartUI() {
  let total = 0;
  $('#cartItems').innerHTML = carrito.map(i => { total += i.price * i.quantity; return `<tr>
    <td class="text-start fw-bold">${i.name}</td><td>${money(i.price)}</td>
    <td><div class="btn-group btn-group-sm"><button class="btn btn-outline-secondary" onclick="changeQuantity('${i.id}',-1)">−</button><span class="btn btn-light disabled fw-bold">${i.quantity}</span><button class="btn btn-outline-secondary" onclick="changeQuantity('${i.id}',1)">+</button></div></td>
    <td class="fw-bold">${money(i.price * i.quantity)}</td><td><button class="btn btn-sm btn-outline-danger" onclick="removeItem('${i.id}')">Quitar</button></td></tr>`; }).join('');
  $('#cartEmpty').style.display = carrito.length ? 'none' : 'block';
  $('#btnConfirmarPedido').disabled = !carrito.length;
  $('#cartTotal').textContent = total.toFixed(2); cartCount();
}
window.changeQuantity = (id, d) => { const i = carrito.find(x => x.id === id); if (!i) return; i.quantity += d; i.quantity <= 0 ? removeItem(id) : updateCartUI(); };
window.removeItem = id => { carrito = carrito.filter(i => i.id !== id); updateCartUI(); };
$('#btnCarrito').addEventListener('click', () => {
  if (!sesion) { showToast('Acceso restringido:', 'ingresa para ver y procesar tu carrito.'); modal('registroModal').show(); }
  else { updateCartUI(); modal('carritoModal').show(); }
});

/* ================= PEDIDO: CUENTA REGRESIVA + LÍNEA DE TIEMPO ================= */
let P = store.get('va_pedido');
const CIRC = 326.7, pad = n => String(n).padStart(2, '0');
const MSG = ['La tienda aceptó tu orden.', 'Estamos alistando ingredientes frescos y marinando.', 'La cocina está armando y emplatando tu pedido.', '¡Listo! Ya puedes recogerlo o te lo llevamos a la mesa.'];

$('#btnConfirmarPedido').addEventListener('click', () => {
  modal('carritoModal').hide();
  const prueba = esAdmin() && $('#chkPrueba').checked; $('#chkPrueba').checked = false;
  const min = Math.max(...carrito.map(i => TIEMPO[i.categoria] || 10));
  const dur = prueba ? 15000 : min * 60000;
  let nro = 'PRUEBA';
  if (!prueba) { const c = (store.get('va_nro') || 0) + 1; store.set('va_nro', c); nro = 'B001-' + String(c).padStart(6, '0'); }
  else { const c = (store.get('va_nro_p') || 0) + 1; store.set('va_nro_p', c); nro = 'T001-' + String(c).padStart(6, '0'); }
  P = { items: carrito.map(({ name, price, quantity, k }) => ({ name, price, quantity, k })), total: carrito.reduce((s, i) => s + i.price * i.quantity, 0),
        cliente: sesion.nombre, nro, fecha: new Date().toLocaleString('es-PE'), end: Date.now() + dur, dur, done: false, prueba };
  store.set('va_pedido', P); carrito = []; updateCartUI();
  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
  showToast('Orden confirmada:', prueba ? 'pedido de prueba en marcha (15 s).' : `¡Gracias, ${sesion.nombre.split(' ')[0]}! Tu pedido pasó a cocina (${min} min).`, 'bg-success');
  $('#pillOrder').classList.remove('d-none'); fillSummary(); tick(); setTimeout(() => modal('modalEstado').show(), 400);
});
$('#pillOrder').onclick = () => { fillSummary(); modal('modalEstado').show(); };
$('#btnDemo').onclick = () => { if (!esAdmin() || !P || P.done) return; P.prueba = true; P.dur = 15000; P.end = Date.now() + 15000; store.set('va_pedido', P); tick(); };
function fillSummary() {
  if (!P) return;
  $('#trkNro').textContent = 'Pedido N° ' + P.nro; $('#trkTotal').textContent = money(P.total);
  $('#trkItems').innerHTML = P.items.map(i => `<li><span>${i.quantity} × ${i.name}</span><b>${money(i.price * i.quantity)}</b></li>`).join('');
}
function render(rem, p) {
  const s = Math.ceil(rem / 1000), t = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  const cur = P.done ? 3 : (p < .45 ? 1 : 2);
  $('#tTime').textContent = P.done ? '¡Listo!' : t; $('#tLabel').textContent = P.done ? 'buen provecho' : 'restantes';
  $('#pillTime').textContent = P.done ? '¡Listo!' : t; $('#pillLbl').textContent = P.done ? 'Tu pedido está' : 'Tu pedido';
  $('#pillOrder').style.setProperty('--pp', p.toFixed(4));
  $('#ringFg').style.strokeDashoffset = (CIRC * (1 - rem / P.dur)).toFixed(1);
  const rb = $('#ringbox'); rb.style.setProperty('--lvl', (P.done ? 100 : 100 * rem / P.dur).toFixed(1));
  rb.classList.toggle('done', P.done);
  $('#sea').style.setProperty('--p', p.toFixed(4));
  $$('.dot').forEach((d, i) => { d.classList.toggle('is-done', i < cur || P.done); d.classList.toggle('is-now', i === cur && !P.done); });
  $$('#steps li').forEach((li, i) => { li.classList.toggle('is-done', i < cur || P.done); li.classList.toggle('is-now', i === cur && !P.done); });
  $('#trkMsg').textContent = MSG[cur]; $('#estadoTitulo').textContent = P.done ? 'Tu pedido está listo' : 'Estado de tu pedido';
  $('#trkEta').textContent = new Date(P.end).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  $('#trkEtaP').hidden = P.done; $('#trkTest').hidden = !P.prueba;
  $('#ask').hidden = !P.done; $('#btnDemo').hidden = P.done || !esAdmin();
  document.title = P.done ? '¡Pedido listo! · Villa Azul' : `(${t}) Villa Azul`;
}
function tick() {
  if (!P) return;
  const rem = Math.max(0, P.end - Date.now());
  if (rem <= 0 && !P.done) { P.done = true; registrarVenta(); store.set('va_pedido', P); render(0, 1); avisar(); return; }
  render(rem, P.done ? 1 : 1 - rem / P.dur);
}
setInterval(tick, 250);
function registrarVenta() {
  if (P.reg) return; P.reg = true;
  if (P.prueba) { store.set('va_pruebas', { d: new Date().toDateString(), n: ((store.get('va_pruebas') || {}).d === new Date().toDateString() ? store.get('va_pruebas').n : 0) + 1 }); return; }
  const v = store.get('va_ventas') || []; v.push({ nro: P.nro, cliente: P.cliente, ts: Date.now(), total: P.total, items: P.items }); store.set('va_ventas', v);
}
function avisar() {
  chime(); showToast('¡Pedido listo!', 'Tu pedido de Villa Azul está listo para servirse.', 'bg-success');
  $('#pillOrder').classList.add('is-done'); modal('modalEstado').show();
  if ('Notification' in window && Notification.permission === 'granted') new Notification('Cevichería Villa Azul', { body: 'Tu pedido está listo.', icon: LOGO });
}
function chime() {
  try { const ac = new (window.AudioContext || window.webkitAudioContext)();
    [659, 784, 988].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .18;
      o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + .5);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .55); }); } catch {}
}
function cerrarPedido() {
  P = null; store.del('va_pedido'); document.title = 'Cevichería Villa Azul | Alta Cocina Marina';
  $('#pillOrder').classList.add('d-none'); $('#pillOrder').classList.remove('is-done'); modal('modalEstado').hide();
}
$('#askNo').onclick = () => { cerrarPedido(); showToast('Gracias:', 'que lo disfrutes. ¡Te esperamos pronto!'); };
$('#askSi').onclick = () => {
  const url = URL.createObjectURL(new Blob([buildBoleta(P)], { type: 'application/pdf' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `boleta-${P.nro}.pdf` });
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  cerrarPedido(); showToast('Boleta generada:', 'se descargó tu boleta en PDF.', 'bg-success');
};

/* ================= DASHBOARD (solo admin) ================= */
const CATS = { platos: ['Platos', '#1478C8'], combos: ['Combos', '#C5A059'], guarniciones: ['Guarniciones', '#6FD0F2'], bebidas: ['Bebidas', '#E23A2E'] };
function ventasHoy() {
  const hoy = new Date().toDateString(), real = (store.get('va_ventas') || []).filter(v => new Date(v.ts).toDateString() === hoy);
  if (real.length) return { v: real, demo: false };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ids = Object.keys(ALL), hrs = [11, 12, 12, 13, 13, 13, 14, 14, 15, 16, 17, 18, 19, 19, 20, 21], v = [];
  for (let n = 0; n < 34; n++) {
    const d = new Date(); d.setHours(hrs[Math.floor(rnd() * hrs.length)], Math.floor(rnd() * 60), 0, 0);
    const items = Array.from({ length: 1 + Math.floor(rnd() * 3) }, () => { const p = ALL[ids[Math.floor(rnd() * ids.length)]]; return { name: p.name, price: p.price, quantity: 1 + Math.floor(rnd() * 2), k: p.k }; });
    v.push({ nro: 'B001-' + String(900 + n).padStart(6, '0'), cliente: ['Marcos H.', 'Lucía P.', 'Carlos R.', 'Ana M.', 'Diego S.', 'Rosa T.'][n % 6], ts: d.getTime(), total: items.reduce((s, i) => s + i.price * i.quantity, 0), items });
  }
  return { v: v.sort((a, b) => a.ts - b.ts), demo: true };
}
function renderDash() {
  const { v, demo } = ventasHoy(), tot = v.reduce((s, x) => s + x.total, 0), uds = v.reduce((s, x) => s + x.items.reduce((a, i) => a + i.quantity, 0), 0);
  const porHora = {}; v.forEach(x => { const h = new Date(x.ts).getHours(); porHora[h] = (porHora[h] || 0) + x.total; });
  const horas = Array.from({ length: 12 }, (_, i) => 11 + i), mx = Math.max(1, ...horas.map(h => porHora[h] || 0)), pico = horas.reduce((a, h) => (porHora[h] || 0) > (porHora[a] || 0) ? h : a, 11);
  const prod = {}; const cat = {}; v.forEach(x => x.items.forEach(i => { prod[i.name] = (prod[i.name] || 0) + i.quantity; cat[i.k] = (cat[i.k] || 0) + i.price * i.quantity; }));
  const top = Object.entries(prod).sort((a, b) => b[1] - a[1]).slice(0, 6), tmax = top.length ? top[0][1] : 1;
  const bars = horas.map((h, i) => { const val = porHora[h] || 0, bh = val / mx * 140, x = 16 + i * 43;
    return `<rect x="${x}" y="${170 - bh}" width="30" height="${Math.max(bh, 3)}" rx="8" fill="url(#gb)" ${h === pico && val ? 'stroke="#C5A059" stroke-width="2"' : ''}><title>${h}:00 · ${money(val)}</title></rect><text x="${x + 15}" y="190" text-anchor="middle" font-size="11" fill="#6a819a">${h}h</text>${val && h === pico ? `<text x="${x + 15}" y="${160 - bh}" text-anchor="middle" font-size="11" font-weight="700" fill="#0B2545">${Math.round(val)}</text>` : ''}`; }).join('');
  let acc = 0; const C = 2 * Math.PI * 42, ctot = Object.values(cat).reduce((a, b) => a + b, 0) || 1;
  const arcs = Object.keys(CATS).map(k => { const len = (cat[k] || 0) / ctot * C, s = `<circle r="42" cx="60" cy="60" fill="none" stroke="${CATS[k][1]}" stroke-width="16" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-acc}" transform="rotate(-90 60 60)"/>`; acc += len; return s; }).join('');
  const pr = store.get('va_pruebas'), pruebas = pr && pr.d === new Date().toDateString() ? pr.n : 0;
  $('#dashFecha').textContent = new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#dashBody').innerHTML = `
  ${demo ? '<div class="dash__note"><b>Datos de ejemplo.</b> Aún no hay ventas reales hoy en este navegador; cuando se completen pedidos de clientes, el panel mostrará solo esos.</div>' : ''}
  <div class="kpis" id="dsResumen">
    <div class="kpi kpi--a"><small>Ventas del día</small><b>${money(tot)}</b><span>${v.length} pedidos completados</span></div>
    <div class="kpi kpi--b"><small>Ticket promedio</small><b>${money(v.length ? tot / v.length : 0)}</b><span>por pedido</span></div>
    <div class="kpi kpi--c"><small>Productos vendidos</small><b>${uds}</b><span>unidades</span></div>
    <div class="kpi kpi--d"><small>Hora pico</small><b>${v.length ? pico + ':00' : '—'}</b><span>mayor venta del día</span></div>
  </div>
  <div class="dgrid">
    <div class="panel" id="dsHoras"><h6>Ventas por hora (S/)</h6>
      <svg viewBox="0 0 540 200"><defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FD0F2"/><stop offset="1" stop-color="#1478C8"/></linearGradient></defs>
      <line x1="8" y1="170" x2="532" y2="170" stroke="#dbe8f1"/>${bars}</svg></div>
    <div class="panel"><h6>Ventas por categoría</h6>
      <svg viewBox="0 0 120 120" style="max-width:190px;margin:auto"><circle r="42" cx="60" cy="60" fill="none" stroke="#eaf2f8" stroke-width="16"/>${arcs}<text x="60" y="58" text-anchor="middle" font-size="9" fill="#6a819a">Total</text><text x="60" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2545">${Math.round(tot)}</text></svg>
      <div class="legend">${Object.keys(CATS).map(k => `<span><i style="background:${CATS[k][1]}"></i>${CATS[k][0]} ${Math.round((cat[k] || 0) / ctot * 100)}%</span>`).join('')}</div></div>
  </div>
  <div class="dgrid">
    <div class="panel" id="dsPedidos"><h6>Pedidos del día</h6><div class="table-responsive"><table><thead><tr><th>N°</th><th>Cliente</th><th>Hora</th><th>Items</th><th>Total</th><th>Estado</th></tr></thead><tbody>
      ${v.slice(-8).reverse().map(x => `<tr><td>${x.nro}</td><td>${x.cliente}</td><td>${new Date(x.ts).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}</td><td>${x.items.reduce((a, i) => a + i.quantity, 0)}</td><td><b>${money(x.total)}</b></td><td><span class="tag">Entregado</span></td></tr>`).join('') || '<tr><td colspan="6" class="text-center text-muted py-3">Sin pedidos todavía</td></tr>'}</tbody></table></div></div>
    <div class="panel" id="dsTop"><h6>Más vendidos</h6>${top.map(([n, q]) => `<div class="top-row"><span>${n}</span><em>${q} uds</em><div class="bar"><i style="width:${q / tmax * 100}%"></i></div></div>`).join('') || '<p class="text-muted small">Sin datos</p>'}</div>
  </div>
  <div class="dash__foot"><span>Pedidos de prueba excluidos hoy: <b>${pruebas}</b></span>${demo ? '' : '<button id="btnResetVentas">Reiniciar ventas guardadas</button>'}</div>`;
  const r = $('#btnResetVentas'); if (r) r.onclick = () => { if (confirm('¿Borrar todas las ventas guardadas en este navegador?')) { store.del('va_ventas'); renderDash(); } };
}
function abrirDash(go) {
  if (!esAdmin()) return; renderDash(); modal('dashModal').show();
  if (go) setTimeout(() => document.getElementById(go)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
}
$('#admWrap').addEventListener('click', e => {
  const b = e.target.closest('[data-go]'); if (b) { abrirDash(b.dataset.go); $('#admWrap').classList.remove('open'); return; }
  if (e.target.closest('#admBtn')) $('#admWrap').classList.toggle('open');
});
document.addEventListener('click', e => { if (!e.target.closest('#admWrap')) $('#admWrap').classList.remove('open'); });

/* Estado inicial */
paintSesion();
if (P) { $('#pillOrder').classList.remove('d-none'); if (P.done) $('#pillOrder').classList.add('is-done'); fillSummary(); tick(); }