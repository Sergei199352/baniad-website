const buttons = document.querySelectorAll('.languages button');
function render(lang) {
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.title = t.name;
  document.querySelectorAll('[data-key]').forEach(el => el.textContent = t[el.dataset.key]);
  buttons.forEach(button => button.setAttribute('aria-pressed', button.lang === lang));
  const value = field => typeof field === 'string' ? field : field?.[lang];
  document.querySelector('#cards').replaceChildren(...listings.map((item, index) => {
    const number = String(index + 1).padStart(2, '0');
    const card = document.createElement('article');
    card.innerHTML = '<div class="picture"><span class="label"><svg><use href="#photo"/></svg><span></span></span></div><h3></h3><dl></dl>';
    const name = value(item.name) || value(item.breed) || '[' + t.chicken + ' ' + number + ']';
    card.querySelector('h3').textContent = name;
    if (item.image) {
      const img = new Image();
      img.src = item.image;
      img.alt = name;
      card.querySelector('.picture').replaceChildren(img);
    } else {
      card.querySelector('.label span').textContent = t.photo;
    }
    for (const key of ['breed', 'age', 'weight', 'availability', 'price']) {
      if (key === 'breed' && !value(item.name)) continue;
      if (!value(item[key])) continue;
      const label = document.createElement('dt');
      const detail = document.createElement('dd');
      label.textContent = t[key];
      detail.textContent = value(item[key]);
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
