/* =========================================================
   O'yinlar Olami — bosh sahifa mantiqi
   O'yinlar games-data.js faylida saqlanadi.
   ========================================================= */

const state = { search: '', genre: 'Barchasi', sort: 'popular' };

const sizeInGB = size => {
  const value = parseFloat(size);
  return size.includes('MB') ? value / 1024 : value;
};

const $ = id => document.getElementById(id);
const grid = $('gamesGrid');
const filterRow = $('filterRow');
const categoryGrid = $('categoryGrid');
const modal = $('modal');
let currentGame = null;

/* ===== RENDER ===== */
function coverStyle(game) {
  return `background: radial-gradient(circle at 30% 25%, ${game.colors[0]}, ${game.colors[1]} 75%)`;
}

function favButtonHTML(game, extraClass = '') {
  const active = typeof isFavorite === 'function' && isFavorite(game.id);
  return `<button type="button" class="fav-btn ${active ? 'active' : ''} ${extraClass}" data-fav="${game.id}"
    aria-label="${active ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo\'shish'}"
    title="${active ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo\'shish'}">${active ? '♥' : '♡'}</button>`;
}

function cardHTML(game) {
  return `
    <article class="game-card" data-card="${game.id}">
      <div class="game-cover" style="${coverStyle(game)}">
        <span class="cover-fallback" aria-hidden="true">${game.emoji}</span>
        ${game.image ? `<img class="cover-img" src="${game.image}" alt="${game.title} muqovasi" loading="lazy" onerror="this.remove()">` : ''}
        ${game.badge ? `<span class="cover-badge">${game.badge}</span>` : ''}
        <span class="cover-rating">★ ${game.rating.toFixed(1)}</span>
        ${favButtonHTML(game)}
      </div>
      <div class="game-body">
        <span class="game-genre">${game.genre}</span>
        <h3>${game.title}</h3>
        <p class="game-desc">${game.desc}</p>
        <div class="game-tags">${game.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
        <div class="card-footer">
          <span class="size">${game.size}</span>
          <button class="download-btn" data-id="${game.id}">Yuklab olish ⬇</button>
        </div>
      </div>
    </article>`;
}

function getVisibleGames() {
  const query = state.search.trim().toLocaleLowerCase('uz');
  let list = GAMES.filter(game => {
    const matchGenre = state.genre === 'Barchasi' || game.genre === state.genre;
    const haystack = `${game.title} ${game.genre} ${game.desc} ${game.tags.join(' ')}`.toLocaleLowerCase('uz');
    return matchGenre && (!query || haystack.includes(query));
  });

  switch (state.sort) {
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    case 'new': list.sort((a, b) => b.year - a.year); break;
    case 'size': list.sort((a, b) => sizeInGB(a.size) - sizeInGB(b.size)); break;
    default: list.sort((a, b) => (b.badge === 'TOP') - (a.badge === 'TOP') || b.rating - a.rating);
  }
  return list;
}

function renderGames() {
  const list = getVisibleGames();
  grid.innerHTML = list.map(cardHTML).join('');
  $('emptyState').hidden = list.length !== 0;
  $('resultLine').textContent = `${list.length} ta o'yin topildi${state.genre !== 'Barchasi' ? ` · ${state.genre}` : ''}`;
}

function renderFilters() {
  filterRow.innerHTML = CATEGORIES.map(cat => `
    <button class="filter-chip ${cat.name === state.genre ? 'active' : ''}" data-genre="${cat.name}">${cat.name}</button>
  `).join('');
}

function renderCategories() {
  categoryGrid.innerHTML = CATEGORIES.map(cat => `
    <button class="category-card ${cat.name === state.genre ? 'active' : ''}" data-genre="${cat.name}">
      <span class="category-icon">${cat.icon}</span>
      <strong>${cat.name}</strong>
      <small>${cat.count} ta o'yin</small>
    </button>
  `).join('');
}

/* ===== FILTER EVENTS ===== */
filterRow.addEventListener('click', e => {
  const btn = e.target.closest('[data-genre]');
  if (!btn) return;
  state.genre = btn.dataset.genre;
  renderFilters(); renderCategories(); renderGames();
});

categoryGrid.addEventListener('click', e => {
  const btn = e.target.closest('[data-genre]');
  if (!btn) return;
  state.genre = btn.dataset.genre;
  renderFilters(); renderCategories(); renderGames();
  $('games').scrollIntoView({ behavior: 'smooth' });
});

$('searchInput').addEventListener('input', e => { state.search = e.target.value; renderGames(); });
$('sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderGames(); });
$('resetBtn').addEventListener('click', () => {
  state.search = ''; state.genre = 'Barchasi';
  $('searchInput').value = '';
  renderFilters(); renderCategories(); renderGames();
});

/* ===== FAVORITES ===== */
function handleFavorite(gameId, button) {
  if (typeof getCurrentUser !== 'function' || !getCurrentUser()) {
    showToast('Sevimlilarga qo\'shish uchun avval tizimga kiring.');
    setTimeout(() => { window.location.href = 'auth.html'; }, 1400);
    return;
  }

  const active = toggleFavorite(gameId);
  button.classList.toggle('active', active);
  button.textContent = active ? '♥' : '♡';
  button.title = active ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo\'shish';
  button.setAttribute('aria-label', button.title);

  if (currentGame && currentGame.id === Number(gameId)) {
    const modalFav = $('modalFav');
    modalFav.classList.toggle('active', active);
    modalFav.textContent = active ? '♥ Sevimlilarda' : '♡ Sevimlilarga';
  }

  renderAuthArea();
  showToast(active ? 'O\'yin sevimlilarga qo\'shildi ❤️' : 'O\'yin sevimlilardan olib tashlandi.');
}

grid.addEventListener('click', e => {
  const fav = e.target.closest('.fav-btn');
  if (fav) {
    e.preventDefault();
    handleFavorite(fav.dataset.fav, fav);
    return;
  }
  const btn = e.target.closest('.download-btn');
  if (btn) openModal(btn.dataset.id);
});

window.refreshFavorites = renderGames;

/* ===== MODAL ===== */
function openModal(id) {
  const game = GAMES.find(g => g.id === Number(id));
  if (!game) return;
  currentGame = game;
  $('modalCover').style.cssText = coverStyle(game);
  const cover = typeof gamePortrait === 'function' ? gamePortrait(game) : game.image;
  $('modalCover').innerHTML = `
    <span class="modal-emoji" aria-hidden="true">${game.emoji}</span>
    ${cover ? `<img src="${cover}" alt="${game.title} muqovasi" onerror="this.remove()">` : ''}`;
  $('modalGenre').textContent = game.genre + (game.badge ? ` · ${game.badge}` : '');
  $('modalTitle').textContent = game.title;
  $('modalDesc').textContent = game.desc;
  $('modalMeta').innerHTML = `
    <li>Hajmi<b>${game.size}</b></li>
    <li>Baho<b>★ ${game.rating.toFixed(1)} / 5</b></li>
    <li>Platforma<b>${game.platform}</b></li>
    <li>Versiya<b>${game.version}</b></li>
    <li>Chiqish yili<b>${game.year}</b></li>
    <li>Tillar<b>O'zbekcha, Ruscha, Inglizcha</b></li>`;
  $('downloadLink').href = game.url || '#';

  const modalFav = $('modalFav');
  const active = typeof isFavorite === 'function' && isFavorite(game.id);
  modalFav.classList.toggle('active', active);
  modalFav.textContent = active ? '♥ Sevimlilarda' : '♡ Sevimlilarga';

  $('modalNote').textContent = game.url === '#'
    ? "Eslatma: bu demo ko'rinish. Haqiqiy yuklab olish havolasini games-data.js faylidagi 'url' maydoniga yozing."
    : 'Fayl yuklab olish boshlandi. Agar brauzer bloklasa, ruxsat bering.';

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('modalClose').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  currentGame = null;
}

$('modalClose').addEventListener('click', closeModal);
$('modalCancel').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

$('modalFav').addEventListener('click', () => {
  if (!currentGame) return;
  handleFavorite(currentGame.id, document.querySelector(`.fav-btn[data-fav="${currentGame.id}"]`));
});

$('downloadLink').addEventListener('click', e => {
  if (!currentGame) return;

  const loggedIn = typeof getCurrentUser === 'function' && getCurrentUser();
  if (loggedIn) recordDownload(currentGame.id);

  if (currentGame.url === '#') {
    e.preventDefault();
    showToast(loggedIn
      ? 'Demo havola: tarixga saqlandi. Haqiqiy URL games-data.js da sozlanadi.'
      : 'Demo havola: haqiqiy URL games-data.js da sozlanadi. Tarix uchun tizimga kiring.');
  } else {
    showToast(loggedIn ? 'Yuklab olish boshlandi ⬇️' : 'Yuklab olish boshlandi ⬇️');
  }

  if (loggedIn) renderAuthArea();
});

/* ===== MISC ===== */
$('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = $('emailInput').value;
  $('emailInput').value = '';
  showToast(`Rahmat! ${email} manziliga yangiliklarni yuboramiz.`);
});

document.querySelectorAll('[data-info]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showToast(`${link.dataset.info} bo'limi tez orada qo'shiladi.`);
  });
});

$('year').textContent = new Date().getFullYear();

/* ===== URL ORQALI QIDIRUV (?q=...) ===== */
const queryParam = new URLSearchParams(window.location.search).get('q');
if (queryParam) {
  state.search = queryParam;
  $('searchInput').value = queryParam;
}

renderFilters();
renderCategories();
renderGames();
