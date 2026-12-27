const viewer = document.querySelector('#viewer');
const preview = viewer.querySelector('img');
function showGallery(photos, index) {
  function move(step) {
    index = (index + step + photos.length) % photos.length;
    preview.src = photos[index].image;
    preview.alt = photos[index].alt;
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

const lang = document.documentElement.lang;
const photos = Array.from(document.querySelectorAll('.picture img'), img => ({
  image: img.src, alt: img.alt
}));
document.querySelectorAll('.picture').forEach((link, index) => {
  link.onclick = event => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showGallery(photos, index);
  };
});

const requested = new URLSearchParams(location.search).get('lang');
document.querySelectorAll('.languages a').forEach(link => {
  const update = () => { link.hash = location.hash; };
  update();
  window.addEventListener('hashchange', update);
  if (requested === link.lang && requested !== lang) location.replace(link.href);
});
function highlight() {
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === (location.hash || '#home')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', highlight);
highlight();
