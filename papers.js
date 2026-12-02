const filters = document.getElementById('publication-filters');
const records = Array.from(document.querySelectorAll('#publication-list [data-type]'));
const count = document.getElementById('paper-count');

function selectPublicationType(type) {
  let visible = 0;
  for (const record of records) {
    record.hidden = type !== 'all' && record.dataset.type !== type;
    if (!record.hidden) visible += 1;
  }

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === type));
  }
  count.textContent = visible + (visible === 1 ? ' work' : ' works');
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (button) selectPublicationType(button.dataset.filter);
});

filters.hidden = false;
