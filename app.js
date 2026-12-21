const $ = s => document.querySelector(s);
const money = n => STORE.currency + " " + Number(n).toLocaleString("en-PK");
const getCart = () => JSON.parse(localStorage.getItem("samkids_cart") || "[]");
const setCart = c => { localStorage.setItem("samkids_cart", JSON.stringify(c)); updateCount(); };
const finalPrice = p => (p.salePrice && p.salePrice < p.price) ? p.salePrice : p.price;
const byId = id => PRODUCTS.find(p => p.id == id);

/* ---------- Layout (header, drawer, footer, whatsapp) ---------- */
function buildLayout() {
  const links = CATEGORIES.map(c => `<a href="${c.file}">${c.emoji} ${c.name}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
  <header><div class="wrap bar">
    <button class="icon-btn" id="menuBtn" aria-label="Menu">☰</button>
    <a href="index.html" class="logo">SAM<span>KIDS</span></a>
    <a href="order.html" class="icon-btn" aria-label="Cart" style="display:grid;place-items:center">🛒<span id="cartCount">0</span></a>
  </div></header>
  <div id="overlay"></div>
  <nav id="drawer"><h3>Categories</h3>
    <a href="index.html">🏠 Home</a>${links}
    <h3 style="margin-top:16px">Help</h3>
    <a href="guidelines.html">📘 Guidelines</a>
    <a href="terms.html">📜 Terms & Conditions</a>
    <a href="contact.html">📞 Contact Us</a>
  </nav>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap fgrid">
    <div><div class="logo">SAM<span>KIDS</span></div><p>Soft, safe and adorable clothing for your little ones.</p></div>
    <div><b>Categories</b>${links}</div>
    <div><b>Information</b><a href="guidelines.html">Guidelines</a><a href="terms.html">Terms & Conditions</a><a href="contact.html">Contact Us</a></div>
    <div><b>Contact</b><a href="tel:+${STORE.phone}">📞 ${STORE.phoneShow}</a><a href="mailto:${STORE.email}">✉️ ${STORE.email}</a></div>
  </div><p class="copy">© ${new Date().getFullYear()} SAMKIDS. All rights reserved.</p></footer>
  <a id="wa" href="https://wa.me/${STORE.phone}?text=${encodeURIComponent("Hello SAMKIDS, I would like to ask about an item.")}" target="_blank" rel="noopener" aria-label="WhatsApp">💬</a>
  <div id="modal"><div class="mbox" id="mbox"></div></div>`);
  const toggle = () => document.body.classList.toggle("open");
  $("#menuBtn").onclick = toggle; $("#overlay").onclick = toggle;
  $("#modal").onclick = e => { if (e.target.id === "modal") $("#modal").classList.remove("show"); };
  updateCount();
}
function updateCount() {
  const n = getCart().reduce((a, i) => a + i.qty, 0);
  const el = $("#cartCount"); if (el) el.textContent = n;
}

/* ---------- Cards ---------- */
function card(p) {
  const sale = p.salePrice && p.salePrice < p.price;
  const off = sale ? Math.round((1 - p.salePrice / p.price) * 100) : 0;
  return `<article class="card" data-id="${p.id}">
    <div class="imgwrap" data-open="${p.id}">
      <img loading="lazy" src="${p.images[0]}" alt="${p.name}" width="400" height="400">
      ${p.badge ? `<span class="bdg new">${p.badge}</span>` : ""}
      ${sale ? `<span class="bdg sale">-${off}%</span>` : ""}
      ${p.inStock ? "" : `<div class="oosTag">Out of Stock</div>`}
    </div>
    <div class="info">
      <h3 data-open="${p.id}">${p.name}</h3>
      <div class="price">${money(finalPrice(p))}${sale ? `<s>${money(p.price)}</s>` : ""}</div>
      <button class="btn" data-add="${p.id}" ${p.inStock ? "" : "disabled"}>${p.inStock ? "🛒 Add to Cart" : "Out of Stock"}</button>
    </div></article>`;
}
function render(sel, list) {
  const el = $(sel); if (!el) return;
  el.innerHTML = list.length ? list.map(card).join("") : `<p class="empty">New items are coming soon to this category. 🎀</p>`;
}

/* ---------- Cart ---------- */
function addToCart(id, qty = 1) {
  const c = getCart(), f = c.find(i => i.id == id);
  f ? f.qty += qty : c.push({ id: +id, qty });
  setCart(c); toast("Added to cart ✅");
}
function toast(t) {
  const d = document.createElement("div");
  d.textContent = t;
  d.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#2b6b5a;color:#fff;padding:10px 20px;border-radius:30px;z-index:200;font-weight:700";
  document.body.appendChild(d); setTimeout(() => d.remove(), 1600);
}

/* ---------- Modal ---------- */
function openModal(id) {
  const p = byId(id), sale = p.salePrice && p.salePrice < p.price;
  $("#mbox").innerHTML = `<button class="close" onclick="document.getElementById('modal').classList.remove('show')">✕</button>
    <div><img class="main" id="mainImg" src="${p.images[0]}" alt="${p.name}">
      <div class="thumbs">${p.images.map((s, i) => `<img src="${s}" class="${i ? "" : "on"}" data-th="${s}" alt="">`).join("")}</div></div>
    <div><h2>${p.name}</h2>
      <p class="price" style="font-size:1.3rem;margin:8px 0">${money(finalPrice(p))}${sale ? `<s>${money(p.price)}</s>` : ""}</p>
      <p>${p.desc || ""}</p><br>
      <button class="btn" data-add="${p.id}" ${p.inStock ? "" : "disabled"}>${p.inStock ? "🛒 Add to Cart" : "Out of Stock"}</button></div>`;
  $("#modal").classList.add("show");
}

document.addEventListener("click", e => {
  const a = e.target.closest("[data-add]"); if (a) return addToCart(a.dataset.add);
  const o = e.target.closest("[data-open]"); if (o) return openModal(o.dataset.open);
  const t = e.target.closest("[data-th]");
  if (t) { $("#mainImg").src = t.dataset.th; document.querySelectorAll(".thumbs img").forEach(i => i.classList.remove("on")); t.classList.add("on"); }
});

/* ---------- SEO: Product schema (Google rich results) ---------- */
function addSchema(list) {
  const s = document.createElement("script"); s.type = "application/ld+json";
  s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": list.map(p => ({
    "@type": "Product", name: p.name, image: p.images, description: p.desc, brand: { "@type": "Brand", name: "SAMKIDS" },
    offers: { "@type": "Offer", priceCurrency: "PKR", price: finalPrice(p), availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } })) });
  document.head.appendChild(s);
}

/* ---------- Page init ---------- */
buildLayout();
const page = document.body.dataset.page, cat = document.body.dataset.cat;
if (page === "home") {
  $("#cats").innerHTML = CATEGORIES.map(c => `<a class="cat" href="${c.file}"><b>${c.emoji}</b>${c.name}</a>`).join("");
  render("#newGrid", PRODUCTS.filter(p => p.badge === "NEW").slice(0, 8));
  render("#saleGrid", PRODUCTS.filter(p => p.salePrice && p.salePrice < p.price).slice(0, 8));
  addSchema(PRODUCTS.slice(0, 10));
}
if (cat) { const l = PRODUCTS.filter(p => p.cat === cat); render("#grid", l); addSchema(l); }