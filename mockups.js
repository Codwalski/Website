const tabs = [...document.querySelectorAll('[data-mode]')];
const tiles = [...cards.children];
const preview = document.querySelector('.preview');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');


function selectTile(tile) {
  if (tile.classList.contains('active')) return;
  tiles.forEach(item => item.classList.toggle('active', item === tile));
  const image = tile.querySelector('.photo').cloneNode(true);
  image.querySelector('.alternate')?.remove();
  preview.replaceChildren(image);
  preview.setAttribute('aria-label', 'Open ' + tile.querySelector('strong').textContent);
  preview.onclick = () => tile.click();
}

tiles.forEach(tile => {
  tile.onpointerenter = tile.onfocus = () => selectTile(tile);
});
selectTile(tiles[0]);

function replay() {
  if (!motion.matches) return;
  const mode = document.body.dataset.layout;
  const elements = mode === 'index' ? [preview, ...tiles] : tiles;
  elements.forEach((item, i) => {
    item.getAnimations().filter(a => a.id === 'entrance').forEach(a => a.cancel());
    const start = mode === 'feature' ? {clipPath:'inset(0 100% 0 0)'} :
      {opacity:0, transform:mode === 'index' ? 'translateX(-24px)' : 'translateY(32px)'};
    item.animate([start, {clipPath:'inset(0)', opacity:1, transform:'none'}],
      {id:'entrance', duration:620, delay:i*105, fill:'backwards', easing:'cubic-bezier(.2,.75,.2,1)'});
  });
}
function showLayout(tab) {
  document.body.dataset.layout = tab.dataset.mode;
  tabs.forEach(t => t.setAttribute('aria-pressed', t === tab));
  replay();
}
tabs.forEach(tab => tab.onclick = () => {
  location.hash = tab.dataset.mode;
});
function fromHash() {
  showLayout(tabs.find(t => t.dataset.mode === location.hash.slice(1)) || tabs[0]);
}
window.onhashchange = fromHash;
document.querySelector('#replay').onclick = replay;
fromHash();
