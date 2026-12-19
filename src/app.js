import './styles.css';

const phone = '+41 77 405 67 54';
const phoneHref = 'tel:+41774056754';
const whatsappHref = 'https://wa.me/41774056754?text=வணக்கம்%20Northern%20Sri%20Lanka%20விநியோகம்%20பற்றி%20தெரிந்துகொள்ள%20விரும்புகிறேன்';
const products = [
  { id: 'teddy', name: 'Teddy with Chocolate', ta: 'சாக்லேட் பரிசுப் பெட்டி', price: '€22.49', image: './assets/grocery-basket.jpg', tag: 'பிரபலமானது' },
  { id: 'essentials', name: 'Home Essentials Pack', ta: 'அத்தியாவசியப் பொருட்கள்', price: '€18.90', image: './assets/essentials.jpeg', tag: 'புதியது' },
  { id: 'spices', name: 'Northern Spice Selection', ta: 'நாட்டுச் சுவை மசாலா தொகுப்பு', price: '€14.50', image: './assets/spices.jpg', tag: 'சிறந்த தேர்வு' },
  { id: 'snacks', name: 'Tea-time Favourites', ta: 'தேநீர் நேர சிற்றுண்டிகள்', price: '€9.95', image: './assets/grocery-basket.jpg', tag: 'விரைவில்' },
  { id: 'gift', name: 'Family Care Parcel', ta: 'குடும்ப அன்புப் பொதி', price: '€29.90', image: './assets/essentials.jpeg', tag: 'விற்றுவிட்டது', sold: true }
];
let cart = [];

const productCard = (p, index) => `<article class="product ${index === 0 ? 'lead' : ''}">
  <div class="product-image"><img src="${p.image}" alt="${p.name}" /><span class="tag ${p.sold ? 'sold' : ''}">${p.tag}</span></div>
  <div class="product-info"><h3>${p.ta}</h3><p>${p.name}</p><div class="price-row"><span class="price">${p.price}</span>${p.sold ? '<span style="color:#ef4444;font-size:12px">கையிருப்பில் இல்லை</span>' : `<button class="add" data-add="${p.id}" aria-label="${p.name} சேர்க்க">+</button>`}</div></div>
</article>`;

function render() {
  document.querySelector('#app').innerHTML = `<div class="page">
    <div class="topbar"><span><strong>வட இலங்கைக்கு நேரடி விநியோகம்</strong> · உங்கள் வசதிக்காக</span><a href="${whatsappHref}" target="_blank" rel="noreferrer">WhatsApp மூலம் ஆர்டர் செய்யுங்கள் ↗</a></div>
    <nav class="nav"><a class="brand" href="#top" aria-label="Northern Sri Lanka home"><span class="brand-mark"></span><span>Northern<br /><small>Sri Lanka</small></span></a><div class="nav-links"><a href="#products">பொருட்கள்</a><a href="#services">எங்கள் சேவை</a><a href="#help">தொடர்பு</a></div><button class="cart-btn" id="open-cart">கூடை <span class="count">${cart.reduce((a, x) => a + x.qty, 0)}</span></button></nav>
    <main id="top"><section class="hero"><div><p class="eyebrow">Northern Sri Lanka · வீட்டிற்கு விநியோகம்</p><h1>உங்கள் வீட்டு வாசலுக்கு <span>அன்புடன்.</span></h1><p class="hero-copy">நீங்கள் விரும்பும் உணவுப் பொருட்கள், பரிசுப் பொதிகள் மற்றும் அத்தியாவசியங்களை எளிதாகத் தேர்வு செய்யுங்கள். உங்கள் ஆர்டர் சரியான நேரத்தில், நம்பிக்கையுடன் வந்து சேரும்.</p><div class="actions"><a class="primary" href="#products">பொருட்களைப் பார்க்க <span>↗</span></a><a class="secondary" href="${phoneHref}">☎ ${phone}</a></div></div><div class="hero-art"><div class="hero-note"><b>உங்கள் விருப்பம்.</b>உங்களுக்காகத் தேர்ந்தெடுத்து, அழகாகப் பொதியிடுகிறோம்.</div><img src="./assets/grocery-basket.jpg" alt="இலங்கை மளிகைப் பொருட்கள்" /><div class="ship-badge">✦ கதவு வரை விநியோகம்</div></div></section>
    <section class="service-rail" id="services"><div class="service"><span class="icon">⌂</span><h3>வீட்டிற்கு விநியோகம்</h3><p>குறிப்பிட்ட நாள் அல்லது அடுத்த வேலை நாளில் உங்கள் வாசலில்.</p></div><div class="service"><span class="icon">✦</span><h3>சிறந்த தரம்</h3><p>ஒவ்வொரு பொருளிலும் சிறந்ததை உங்களுக்கு வழங்குகிறோம்.</p></div><div class="service"><span class="icon">↗</span><h3>எளிதான கட்டணம்</h3><p>அட்டை மூலமும் வங்கி பரிமாற்றம் மூலமும் செலுத்தலாம்.</p></div><div class="service"><span class="icon">◉</span><h3>உங்கள் சேவை குழு</h3><p>உதவி வேண்டுமா? ஒரு WhatsApp செய்தி போதும்.</p></div></section>
    <section class="section" id="products"><div class="section-head"><h2>இன்றைய<br /><span style="color:var(--coral)">சிறந்த தேர்வுகள்.</span></h2><p>வீட்டின் சுவையும் அன்பும் நிறைந்த பொருட்களை இங்கே கண்டுபிடியுங்கள். ஒவ்வொரு ஆர்டரும் கவனமாகத் தயாரிக்கப்படுகிறது.</p></div><div class="products">${products.map(productCard).join('')}</div></section>
    <section class="help" id="help"><div class="help-inner"><div><p class="eyebrow" style="color:#fdba74">எங்களுடன் பேசுங்கள்</p><h2>ஆர்டர் செய்ய அல்லது உதவிக்கு?</h2><p>எங்கள் சேவை குழு உங்களுக்காகத் தயாராக உள்ளது — எந்த நேரத்திலும்.</p></div><div class="actions"><a class="primary" href="${phoneHref}">☎ அழைக்க: ${phone}</a><a class="secondary" href="${whatsappHref}" target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div></section></main>
    <footer class="footer"><span>© 2026 Northern Sri Lanka Delivery</span><span>Powered by <strong>Leopis Digital</strong> · <a href="${phoneHref}">${phone}</a></span></footer>
    <div class="drawer-backdrop" id="backdrop"></div><aside class="drawer" aria-label="Shopping cart"><div class="drawer-head"><h2>உங்கள் கூடை</h2><button class="close" id="close-cart">×</button></div><div class="cart-list" id="cart-list"></div><div class="cart-foot"><div class="total"><span>மொத்தம்</span><span id="cart-total">€0.00</span></div><a class="primary full" href="${whatsappHref}" target="_blank" rel="noreferrer">WhatsApp மூலம் ஆர்டர் ↗</a></div></aside>
  </div>`;
  updateCart();
  document.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => addToCart(b.dataset.add)));
  document.querySelector('#open-cart').addEventListener('click', () => document.body.classList.add('open'));
  document.querySelector('#close-cart').addEventListener('click', closeCart);
  document.querySelector('#backdrop').addEventListener('click', closeCart);
}
function closeCart(){document.body.classList.remove('open')}
function addToCart(id){const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({id,qty:1});render()}
function updateCart(){
 const list=document.querySelector('#cart-list');
 if(!cart.length){list.innerHTML='<p class="empty">உங்கள் கூடை தற்போது காலியாக உள்ளது.<br />உங்களுக்குப் பிடித்த பொருளைத் தேர்ந்தெடுத்து சேர்க்கவும்.</p>';return}
 list.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-item"><img src="${p.image}" alt="${p.name}" /><div><h4>${p.ta}</h4><p>${p.price} × ${item.qty}</p></div><button class="remove" data-remove="${p.id}">×</button></div>`}).join('');
 document.querySelector('#cart-total').textContent='€'+cart.reduce((sum,item)=>sum+parseFloat(products.find(p=>p.id===item.id).price.replace('€',''))*item.qty,0).toFixed(2);
 document.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{cart=cart.filter(x=>x.id!==b.dataset.remove);render()}));
}
render();
