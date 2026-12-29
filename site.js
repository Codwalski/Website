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
let galleryCard;

// Measure in viewport coordinates so each layout returns to the right card.
function positionGallery() {
  const card = galleryCard.getBoundingClientRect();
  const x = card.left + card.width / 2 - innerWidth / 2;
  const y = card.top + card.height / 2 - innerHeight / 2;
  dialog.style.setProperty('--card-transform',
    `translate(${x}px, ${y}px) scale(${card.width / dialog.offsetWidth}, ${card.height / dialog.offsetHeight})`);
}

async function dismiss() {
  if (!galleryCard) return dialog.close();
  if (!dialog.classList.contains('expanded')) return;
  positionGallery();
  detail.querySelector('video')?.pause();
  dialog.classList.replace('expanded', 'returning');
  // Keep the native modal and focus trap active through the return transition.
  await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished));
  dialog.close();
}

dialog.querySelector('.close').onclick = dismiss;
dialog.onclick = event => {
  if (event.target === dialog) dismiss();
};
dialog.oncancel = event => {
  event.preventDefault();
  dismiss();
};

const number = value => String(value).padStart(2, '0');
const source = (project, file) => `assets/projects/${project.folder}/${file}`;

projects.forEach(project => {
  const button = document.createElement('button');
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = `
    <span class="photo"><img alt=""></span>
    <span class="card-body">
      <span class="meta"></span>
      <strong></strong>
      <svg aria-hidden="true"><use href="#arrow" /></svg>
      <span class="summary"></span>
    </span>
    <span class="parts"><span></span><span>${number(project.media.length)} files</span></span>`;
  button.querySelector('img').src = source(project, project.media[0][0]);
  const alternate = project.media.slice(1).find(([file]) => !file.endsWith('.mp4'));
  if (alternate) {
    const image = new Image();
    image.className = 'alternate';
    image.alt = '';
    image.src = source(project, alternate[0]);
    button.querySelector('.photo').append(image);
  }
  button.querySelector('.summary').textContent = project.summary || '';
  button.querySelector('.meta').textContent = project.category;
  button.querySelector('strong').textContent = project.title;
  button.querySelector('.parts span').textContent = project.spec;
  button.onclick = () => openGallery(project, button);
  cards.append(button);
});

function openGallery(project, button) {
  galleryCard = button;
  dialog.classList.add('gallery');
  detail.innerHTML = `
    <div class="meta"></div>
    <h2 id="heading"></h2>
    <div class="stage"></div>
    <div class="controls">
      <button aria-label="Previous image"><svg><use href="#down" /></svg></button>
      <div aria-live="polite"><b></b><span></span></div>
      <button aria-label="Next image"><svg><use href="#down" /></svg></button>
    </div>
    <p></p>`;
  detail.querySelector('.meta').textContent = project.category;
  detail.querySelector('h2').textContent = project.title;
  detail.querySelector('p').textContent = project.description;
  const stage = detail.querySelector('.stage');
  const controls = detail.querySelector('.controls');
  const count = project.media.length;
  let index = 0;

  function show(offset) {
    index = (index + offset + count) % count;
    const [file, caption] = project.media[index];
    const url = source(project, file);
    if (file.endsWith('.mp4')) {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.src = url;
      video.setAttribute('aria-label', caption);
      stage.replaceChildren(video);
    } else {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = 'Open full image in a new tab';
      const image = new Image();
      image.alt = caption;
      image.src = url;
      link.append(image);
      stage.replaceChildren(link);
    }
    controls.querySelector('b').textContent = `${number(index + 1)} - ${number(count)}`;
    controls.querySelector('span').textContent = caption;
  }

  controls.querySelectorAll('button').forEach((button, i) => {
    button.hidden = count < 2;
    button.onclick = () => show(i ? 1 : -1);
  });
  dialog.onkeydown = event => {
    if (event.target.tagName === 'VIDEO') return;
    if (event.key === 'ArrowLeft') show(-1);
    if (event.key === 'ArrowRight') show(1);
  };
  show(0);
  dialog.showModal();
  positionGallery();
  // Commit the collapsed state before starting the transition.
  dialog.getBoundingClientRect();
  dialog.classList.add('expanded');
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const item = entry.target;
      if (entry.intersectionRatio >= 0.18) {
        item.classList.add('drawn');
        if (!item.matches('.sketch')) observer.unobserve(item);
      } else if (!entry.isIntersecting && item.matches('.sketch')) {
        item.classList.remove('drawn');
      }
    }
  }, { threshold: [0, 0.18] });
  document.querySelectorAll('#projects .row, .cards button, #experience article, #about > div, .title-block, .sketch')
    .forEach(el => observer.observe(el));
}

document.querySelector('#resume')?.addEventListener('click', () => {
  detail.innerHTML = `<h2 id="heading">Cody Lee</h2>
    <a href="mailto:c85lee@uwaterloo.ca">c85lee@uwaterloo.ca</a>
    <button class="btn primary">Print - Save PDF</button>`;
  detail.querySelector('button').onclick = () => window.print();
  for (const id of ['about', 'experience']) {
    const section = document.getElementById(id);
    if (id === 'experience') detail.append(section.querySelector('h2').cloneNode(true));
    detail.append(section.lastElementChild.cloneNode(true));
  }
  dialog.showModal();
});
dialog.onclose = () => {
  galleryCard = null;
  dialog.style.removeProperty('--card-transform');
  dialog.scrollTop = 0;
  dialog.onkeydown = null;
  dialog.classList.remove('gallery', 'expanded', 'returning');
  detail.replaceChildren();
};
