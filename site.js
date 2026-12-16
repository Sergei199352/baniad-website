const viewer = document.querySelector('#viewer');
const preview = viewer.querySelector('img');
function showGallery(photos, index, lang) {
  function move(step) {
    index = (index + step + photos.length) % photos.length;
    preview.src = photos[index].image;
    preview.alt = photos[index].alt[lang];
    viewer.querySelector('span').textContent = (index + 1) + ' / ' + photos.length;
  }
  viewer.querySelector('#prev').onclick = () => move(-1);
  viewer.querySelector('#next').onclick = () => move(1);
  viewer.querySelector('#close').onclick = () => viewer.close();
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  };
  move(0);
  viewer.showModal();
}

const buttons = document.querySelectorAll('.languages button');
function render(lang) {
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.title = t.name;
  document.querySelector('.landscape').alt = t.cover;
  viewer.setAttribute('aria-label', t.catalogue);
  viewer.querySelectorAll('button').forEach(b => b.setAttribute('aria-label', t[b.id]));
  document.querySelectorAll('[data-key]').forEach(el => el.textContent = t[el.dataset.key]);
  buttons.forEach(button => button.setAttribute('aria-pressed', button.lang === lang));
  const value = field => typeof field === 'string' ? field : field?.[lang];
  document.querySelector('#cards').replaceChildren(...listings.map((item, index) => {
    const number = String(index + 1).padStart(2, '0');
    const card = document.createElement('article');
    card.innerHTML = '<h3></h3><dl></dl>';
    card.querySelector('h3').textContent = value(item.name) || t.chicken + ' ' + number;
    const button = document.createElement('button');
    button.className = 'picture';
    const img = new Image();
    img.loading = 'lazy';
    img.src = item.image;
    img.alt = value(item.alt);
    button.append(img);
    button.onclick = () => showGallery(listings, index, lang);
    card.prepend(button);
    const defaults = {
      breed: value(farmBreed), age: '—', weight: value(saleWeight),
      availability: t.ask, price: t.ask
    };
    for (const key of Object.keys(defaults)) {
      const label = document.createElement('dt');
      const detail = document.createElement('dd');
      label.textContent = t[key];
      detail.textContent = value(item[key]) || defaults[key];
      card.querySelector('dl').append(label, detail);
    }
    return card;
  }));
  document.querySelector('#channels').replaceChildren(...Object.entries(contacts).map(([name, url]) => {
    const active = /^(https:\/\/|mailto:).+/i.test(url);
    const el = document.createElement(active ? 'a' : 'div');
    if (active) el.href = url;
    el.textContent = name === 'Email' ? t.email : name;
    const status = document.createElement('small');
    status.textContent = active ? '↗' : t.pending;
    el.append(status);
    return el;
  }));
}
buttons.forEach(button => button.onclick = () => {
  render(button.lang);
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', button.lang);
    history.replaceState(history.state, '', url);
  }
  try { localStorage.setItem('farm.language', button.lang); } catch {}
});
let language = 'th';
try { if (localStorage.getItem('farm.language') === 'en') language = 'en'; } catch {}
const requested = new URLSearchParams(location.search).get('lang');
render(requested === 'th' || requested === 'en' ? requested : language);
function highlight() {
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === (location.hash || '#home')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', highlight);
highlight();
