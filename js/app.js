const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (n) => n.toLocaleString('uk-UA') + ' ₴';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };

const CATEGORIES = { lifestyle: 'Lifestyle', basketball: 'Баскетбол', running: 'Біг', skate: 'Скейт' };
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const stockOf = (p) => load('sz_stock', {})[p.id] ?? p.stock;
const pairs = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'пара' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'пари' : 'пар');
const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
const on = {};

const getCart = () => load('sz_cart', []).filter((i) => byId(i.id));
const cartTotal = () => getCart().reduce((s, i) => s + byId(i.id).price * i.qty, 0);
function setCart(cart) {
  save('sz_cart', cart);
  const n = cart.reduce((s, i) => s + i.qty, 0);
  $$('[data-badge]').forEach((b) => { b.textContent = n; b.hidden = !n; });
}
function toast(text) {
  $('#toastText').textContent = text;
  bootstrap.Toast.getOrCreateInstance($('#toast'), { delay: 2200 }).show();
}
function addToCart(id, size, qty = 1) {
  const cart = getCart();
  const row = cart.find((i) => i.id === id && i.size === size);
  if (row) row.qty = Math.min(stockOf(byId(id)), row.qty + qty);
  else cart.push({ id, size, qty });
  setCart(cart);
  toast(`${byId(id).name} (EU ${size}) додано до кошика`);
}

function card(p) {
  const d = p.old_price ? Math.round((1 - p.price / p.old_price) * 100) : 0;
  const url = `product.html?slug=${p.slug}`;
  return `
    <div class="col">
      <article class="card product-card h-100 border-0 bg-transparent">
        <a class="thumb" href="${url}">
          <img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy" />
          <div class="badges">
            ${p.is_new ? '<span class="badge text-bg-dark">Новинка</span>' : ''}
            ${d ? `<span class="badge text-bg-danger">-${d}%</span>` : ''}
          </div>
        </a>
        <div class="card-body px-1 pb-3">
          <div class="brand">${p.brand} · ${CATEGORIES[p.category]}</div>
          <a class="name" href="${url}">${p.name}</a>
          <span class="price-current">${money(p.price)}</span>${p.old_price ? `<span class="price-old">${money(p.old_price)}</span>` : ''}
        </div>
        <div class="d-flex gap-2">
          <a class="btn btn-outline-dark btn-sm flex-fill" href="${url}">Докладніше</a>
          <button class="btn btn-dark btn-sm flex-fill" data-add="${p.id}"><i class="bi bi-bag-plus"></i> У кошик</button>
        </div>
      </article>
    </div>`;
}

const allReviews = (id) => [...load('sz_reviews', []), ...REVIEWS].filter((r) => !id || r.product_id === id).sort((a, b) => b.date.localeCompare(a.date));
const reviewCard = (r, cols = '') => `
  <div class="col ${cols}">
    <div class="review h-100">
      <div class="d-flex align-items-center gap-3 mb-3">
        <span class="avatar">${esc(r.author[0].toUpperCase())}</span>
        <div><strong>${esc(r.author)}</strong><div class="stars">${stars(r.rating)}</div></div>
      </div>
      <p class="mb-0 text-secondary">${esc(r.text)}</p>
    </div>
  </div>`;

function home() {
  $('#featured').innerHTML = PRODUCTS.filter((p) => p.is_featured).map(card).join('');
  $('#fresh').innerHTML = PRODUCTS.filter((p) => p.is_new).slice(0, 4).map(card).join('');
  $('#reviews').innerHTML = allReviews().slice(0, 3).map((r) => reviewCard(r)).join('');
}

function catalog() {
  const form = $('#filters');
  $('#brand').innerHTML += [...new Set(PRODUCTS.map((p) => p.brand))].sort().map((b) => `<option>${b}</option>`).join('');
  form.brand.value = new URLSearchParams(location.search).get('brand') || 'all';
  const run = () => {
    const v = Object.fromEntries(new FormData(form));
    const min = +v.min || 0;
    const max = +v.max || Infinity;
    const list = PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(v.q.trim().toLowerCase()) &&
      (v.brand === 'all' || p.brand === v.brand) &&
      (v.cat === 'all' || p.category === v.cat) &&
      (v.size === 'all' || p.sizes.includes(+v.size)) &&
      p.price >= min && p.price <= max);
    if (v.sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (v.sort === 'desc') list.sort((a, b) => b.price - a.price);
    $('#grid').innerHTML = list.map(card).join('');
    $('#empty').hidden = !!list.length;
    $('#count').textContent = `${list.length} ${pairs(list.length)}`;
  };
  form.addEventListener('input', run);
  form.addEventListener('reset', () => setTimeout(run));
  form.addEventListener('submit', (e) => e.preventDefault());
  run();
}

function product() {
  const p = PRODUCTS.find((x) => x.slug === new URLSearchParams(location.search).get('slug'));
  if (!p) { $('#product').hidden = true; $('#missing').hidden = false; return; }
  document.title = `${p.name} — SNEAKZONE`;
  $('#crumb').textContent = p.name;
  const d = p.old_price ? Math.round((1 - p.price / p.old_price) * 100) : 0;
  const left = stockOf(p);
  $('#product').innerHTML = `
    <div class="col-lg-6">
      <div class="gallery">
        <img src="${p.image}" alt="${p.brand} ${p.name}" />
        <div class="badges m-2">
          ${p.is_new ? '<span class="badge text-bg-dark">Новинка</span>' : ''}
          ${d ? `<span class="badge text-bg-danger">-${d}%</span>` : ''}
        </div>
      </div>
    </div>
    <div class="col-lg-6">
      <div class="detail-brand">${p.brand} · ${CATEGORIES[p.category]}</div>
      <h1 class="display-6 mt-1">${p.name}</h1>
      <div class="my-3"><span class="detail-price">${money(p.price)}</span>${p.old_price ? `<span class="price-old fs-5">${money(p.old_price)}</span>` : ''}</div>
      <p class="text-secondary">${p.description}</p>
      <form id="buy" class="needs-validation" novalidate>
        <div class="d-flex justify-content-between mb-2">
          <strong>Розмір (EU)</strong>
          <a href="#" data-bs-toggle="modal" data-bs-target="#sizeModal" class="small text-decoration-underline">Таблиця розмірів</a>
        </div>
        <div class="size-grid mb-3">
          ${p.sizes.map((s) => `<input type="radio" class="btn-check" name="size" id="s${s}" value="${s}" required /><label class="btn btn-outline-dark" for="s${s}">${s}</label>`).join('')}
          <div class="invalid-feedback">Оберіть розмір</div>
        </div>
        <p class="small ${left ? 'text-success' : 'text-danger'}"><i class="bi bi-${left ? 'check-circle' : 'x-circle'}"></i> ${left ? `В наявності: ${left} шт.` : 'Немає в наявності'}</p>
        <button class="btn btn-dark w-100 py-3" ${left ? '' : 'disabled'}><i class="bi bi-bag-plus"></i> Додати до кошика</button>
      </form>
      <ul class="perks">
        <li><i class="bi bi-patch-check"></i>Тільки оригінал, прямі поставки</li>
        <li><i class="bi bi-truck"></i>Нова пошта, 1–3 дні по Україні</li>
        <li><i class="bi bi-arrow-repeat"></i>Безкоштовний обмін розміру 14 днів</li>
      </ul>
    </div>`;
  on.buy = (f) => { addToCart(p.id, +f.size.value); f.reset(); f.classList.remove('was-validated'); };

  const related = PRODUCTS.filter((x) => x.id !== p.id && (x.brand === p.brand || x.category === p.category)).slice(0, 4);
  $('#related').innerHTML = related.map(card).join('');

  const drawReviews = () => {
    const list = allReviews(p.id);
    $('#reviewList').innerHTML = list.length ? list.map((r) => reviewCard(r, 'col-12')).join('') : '<p class="text-secondary">Поки немає відгуків — станьте першим.</p>';
  };
  on.review = (f) => {
    const reviews = load('sz_reviews', []);
    reviews.push({ product_id: p.id, author: f.author.value.trim(), rating: +f.rating.value, text: f.text.value.trim(), date: new Date().toISOString().slice(0, 10) });
    save('sz_reviews', reviews);
    f.reset();
    f.classList.remove('was-validated');
    drawReviews();
    toast('Дякуємо за відгук!');
  };
  drawReviews();
}

function cart() {
  const list = $('#cartItems');
  const draw = () => {
    const items = getCart();
    $('#cartEmpty').hidden = !!items.length;
    $('#cartFull').hidden = !items.length;
    list.innerHTML = items.map((i) => {
      const p = byId(i.id);
      return `
        <div class="cart-row" data-row="${i.id}|${i.size}">
          <a class="mini-thumb" href="product.html?slug=${p.slug}"><img src="${p.image}" alt="${p.name}" /></a>
          <div class="info"><div class="small text-secondary text-uppercase">${p.brand}</div><strong>${p.name}</strong><div class="small text-secondary">Розмір EU ${i.size}</div></div>
          <div class="qty input-group input-group-sm">
            <button class="btn btn-outline-dark" data-act="dec" aria-label="Менше">−</button><span>${i.qty}</span><button class="btn btn-outline-dark" data-act="inc" aria-label="Більше">+</button>
          </div>
          <div class="text-end" style="min-width:110px"><strong>${money(p.price * i.qty)}</strong><br><button class="btn btn-link btn-sm text-secondary p-0" data-act="rm"><i class="bi bi-trash"></i> Видалити</button></div>
        </div>`;
    }).join('');
    $('#cartTotal').textContent = money(cartTotal());
  };
  list.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    const [id, size] = e.target.closest('[data-row]').dataset.row.split('|');
    const items = getCart();
    const row = items.find((i) => i.id === id && i.size === +size);
    if (act === 'rm') items.splice(items.indexOf(row), 1);
    else row.qty = Math.max(1, Math.min(stockOf(byId(id)), row.qty + (act === 'inc' ? 1 : -1)));
    setCart(items);
    draw();
  });
  draw();
}

function checkout() {
  const items = getCart();
  if (!items.length) { location.replace('cart.html'); return; }
  $('#summary').innerHTML = items.map((i) => {
    const p = byId(i.id);
    return `<li class="list-group-item d-flex align-items-center gap-3 px-0"><span class="mini-thumb" style="width:56px;height:56px;padding:.3rem"><img src="${p.image}" alt="" /></span><div class="flex-fill small"><strong>${p.name}</strong><br>EU ${i.size} × ${i.qty}</div><span>${money(p.price * i.qty)}</span></li>`;
  }).join('');
  $('#sumTotal').textContent = money(cartTotal());
  on.checkout = () => {
    const stock = load('sz_stock', {});
    for (const i of items) {
      const p = byId(i.id);
      if (stockOf(p) < i.qty) { toast(`Недостатньо «${p.name}» на складі (залишилось ${stockOf(p)})`); return; }
    }
    items.forEach((i) => { stock[i.id] = stockOf(byId(i.id)) - i.qty; });
    save('sz_stock', stock);
    const orders = load('sz_orders', []);
    const number = 'SZ-' + (1001 + orders.length);
    orders.push({ number, items, total: cartTotal(), date: new Date().toISOString() });
    save('sz_orders', orders);
    setCart([]);
    location.href = `success.html?order=${number}`;
  };
}

function contacts() {
  on.contact = (f) => { f.reset(); f.classList.remove('was-validated'); toast('Повідомлення надіслано. Відповімо протягом робочого дня.'); };
}

function success() {
  const n = new URLSearchParams(location.search).get('order');
  $('#order').textContent = n ? `Номер замовлення: ${esc(n)}` : '';
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const p = byId(btn.dataset.add);
  if (stockOf(p) > 0) addToCart(p.id, p.sizes[0]);
  else toast('Немає в наявності');
});

document.addEventListener('submit', (e) => {
  const f = e.target;
  if (!f.matches('.needs-validation')) return;
  e.preventDefault();
  f.classList.add('was-validated');
  if (f.checkValidity()) on[f.id]?.(f);
});

window.addEventListener('scroll', () => $('#toTop').classList.toggle('d-none', scrollY < 300));

setCart(getCart());
({ home, catalog, product, cart, checkout, contacts, success })[document.body.dataset.page]?.();
