const cards = document.querySelector('.cards');
const views = document.querySelectorAll('.views button');
views.forEach((button, index) => {
  button.onclick = () => {
    cards.classList.toggle('list', index === 1);
    views.forEach(view => view.setAttribute('aria-pressed', view === button));
  };
});

const dialog = document.querySelector('dialog');
const detail = document.querySelector('#detail');
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};

cards.querySelectorAll('article').forEach(card => {
  card.querySelector('button').onclick = () => {
    detail.style.setProperty('--pos', card.style.getPropertyValue('--pos'));
    detail.innerHTML = '<span class="photo"></span><small>Concept illustration</small><div class="meta"></div><h2 id="heading"></h2>';
    detail.querySelector('.meta').textContent = card.querySelector('.meta').textContent;
    detail.querySelector('h2').textContent = card.querySelector('strong').textContent;
    detail.append(card.querySelector('p').cloneNode(true));
    dialog.showModal();
  };
});

document.querySelector('#resume').onclick = () => {
  detail.innerHTML = `<h2 id="heading">Cody Lee</h2>
    <a href="mailto:c85lee@uwaterloo.ca">c85lee@uwaterloo.ca</a>
    <button class="btn primary">Print / Save PDF</button>`;
  detail.querySelector('button').onclick = () => window.print();
  for (const id of ['about', 'experience']) {
    const section = document.getElementById(id);
    if (id === 'experience') detail.append(section.querySelector('h2').cloneNode(true));
    detail.append(section.lastElementChild.cloneNode(true));
  }
  dialog.showModal();
};
dialog.onclose = () => { dialog.scrollTop = 0; };
