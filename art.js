const projects = Array.from(document.querySelectorAll('.project'));
const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  const category = button.dataset.filter;
  for (const item of filters.querySelectorAll('button')) {
    item.setAttribute('aria-pressed', String(item === button));
  }
  for (const project of projects) {
    project.hidden = category !== 'all' && project.dataset.category !== category && project.dataset.source !== category;
  }
});

const dialog = document.querySelector('#detail');
const close = dialog.querySelector('.close');
if (typeof dialog.showModal === 'function') {
  for (const project of projects) {
    const notes = project.querySelector('.project-notes');
    const button = project.querySelector('.inspect');
    button.hidden = false;
    button.setAttribute('aria-haspopup','dialog');
    notes.hidden = true;
    button.addEventListener('click', () => {
      document.querySelector('#detail-img').src = project.querySelector('img').src;
      document.querySelector('#detail-type').textContent = project.querySelector('.kicker').textContent;
      document.querySelector('#detail-title').textContent = project.querySelector('h3').textContent;
      document.querySelector('#detail-notes').replaceChildren(...Array.from(notes.children, node => node.cloneNode(true)));
      dialog.showModal();
      dialog.scrollTop = 0;
      close.focus();
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if(event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}

