let searchIndex = null;

async function openSearchModal() {
  const modal = document.getElementById('search-modal');
  modal.hidden = false;
  const input = document.getElementById('site-search-input');
  input.focus();

  if (!searchIndex) {
    try {
      const langPrefix = document.documentElement.lang === 'ml' ? '/ml' : '';
      const res = await fetch(`${langPrefix}/index.json`);
      searchIndex = await res.json();
    } catch (e) {
      console.error('Search index load failed', e);
    }
  }
}

function closeSearchModal() {
  document.getElementById('search-modal').hidden = true;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSearchModal();
});

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('site-search-input');
  const resultsBox = document.getElementById('site-search-results');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    resultsBox.innerHTML = '';
    if (!q || !searchIndex) return;

    const matches = searchIndex.filter(item =>
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.summary && item.summary.toLowerCase().includes(q)) ||
      (item.tags && item.tags.join(' ').toLowerCase().includes(q))
    ).slice(0, 6);

    if (matches.length === 0) {
      resultsBox.innerHTML = '<p class="small-muted">No matching pages found.</p>';
      return;
    }

    matches.forEach(item => {
      const div = document.createElement('div');
      div.className = 'search-result-item';
      div.innerHTML = `<a href="${item.permalink}"><strong>${item.title}</strong></a><p style="font-size:0.85rem;margin-top:0.25rem;">${item.summary.slice(0, 110)}...</p>`;
      resultsBox.appendChild(div);
    });
  });
});
