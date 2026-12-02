/* =========================================================
   Shaxsiy dashboard mantiqi
   ========================================================= */

const $ = id => document.getElementById(id);

let user = getCurrentUser();
if (!user) {
  window.location.replace('auth.html');
}

const PANEL_TABS = ['overview', 'favorites', 'downloads', 'settings'];
const DAILY_GOAL = 3;

/* ===== HELPERS ===== */
function gameById(id) {
  return GAMES.find(game => game.id === Number(id));
}

function coverStyle(game) {
  return `background: radial-gradient(circle at 30% 25%, ${game.colors[0]}, ${game.colors[1]} 75%)`;
}

function thumbHTML(game, className) {
  return `<span class="${className}" style="${coverStyle(game)}">
    <span class="thumb-emoji" aria-hidden="true">${game.emoji}</span>
    ${game.image ? `<img src="${game.image}" alt="" loading="lazy" onerror="this.remove()">` : ''}
  </span>`;
}

function daysSince(timestamp) {
  return Math.max(1, Math.ceil((Date.now() - timestamp) / 86400000));
}

function downloadFromPanel(game) {
  if (!game) return;
  recordDownload(game.id);
  if (game.url && game.url !== '#') window.open(game.url, '_blank');
  renderAll();
  showToast(game.url === '#'
    ? 'Demo rejim: o\'yin tarixga qo\'shildi. Haqiqiy URL games-data.js da sozlanadi.'
    : `${game.title} yuklab olinmoqda ⬇️`);
}

/* ===== PROFILE ===== */
function renderProfile() {
  user = getCurrentUser();
  if (!user) return;

  $('sideAvatar').textContent = user.avatar;
  $('sideName').textContent = user.name;
  $('sideEmail').textContent = user.email;
  $('sideSince').textContent = `A'zo: ${formatDate(user.createdAt)}`;
  $('greetName').textContent = user.name.split(' ')[0];

  $('statFav').textContent = user.favorites.length;
  $('statDl').textContent = (user.downloads || []).length;
  $('statDays').textContent = daysSince(user.createdAt);
  $('statLib').textContent = GAMES.length;
  $('navFavCount').textContent = user.favorites.length;
  $('navDlCount').textContent = (user.downloads || []).length;
  $('favoritesCount').textContent = `${user.favorites.length} ta o'yin`;

  renderGoal();
}

/* ===== DAILY GOAL ===== */
function renderGoal() {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const todayDownloads = (user.downloads || []).filter(item => item.at >= startOfDay.getTime()).length;
  const percent = Math.min(100, Math.round((todayDownloads / DAILY_GOAL) * 100));
  const label = `${todayDownloads} / ${DAILY_GOAL} amal`;

  ['goalRing', 'sideGoalRing'].forEach(id => {
    const ring = $(id);
    if (ring) ring.style.setProperty('--p', percent);
  });
  ['goalPercent', 'sideGoalPercent'].forEach(id => {
    const el = $(id);
    if (el) el.textContent = `${percent}%`;
  });
  ['goalText', 'sideGoalText'].forEach(id => {
    const el = $(id);
    if (el) el.textContent = label;
  });

  const dateEl = $('todayDate');
  if (dateEl) dateEl.textContent = formatDate(Date.now());
}

/* ===== OVERVIEW ===== */
function renderOverview() {
  const downloads = (user.downloads || []).slice(0, 3);
  const recent = $('recentDownloads');

  recent.innerHTML = downloads.length
    ? downloads.map(download => {
        const game = gameById(download.gameId);
        if (!game) return '';
        return `
          <div class="history-row">
            ${thumbHTML(game, 'history-cover')}
            <div class="history-info">
              <b>${escapeHTML(game.title)}</b>
              <small>${formatDateTime(download.at)} · ${game.size}</small>
            </div>
            <button type="button" class="icon-btn" data-redownload="${game.id}">Yana ⬇</button>
          </div>`;
      }).join('')
    : `<div class="empty-panel" style="padding:26px"><p>Hali yuklab olish yo'q. Kutubxonadan boshlang! 🎮</p></div>`;

  const usedIds = new Set([
    ...user.favorites,
    ...(user.downloads || []).map(download => download.gameId)
  ]);
  const recommendations = GAMES
    .filter(game => !usedIds.has(game.id))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  $('recommendations').innerHTML = recommendations.length
    ? recommendations.map(game => `
        <div class="mini-game" data-tilt>
          ${thumbHTML(game, 'mini-cover')}
          <div class="mini-body">
            <b>${escapeHTML(game.title)}</b>
            <small>${game.genre} · ${game.size}</small>
            <button type="button" data-recommend="${game.id}">Yuklab olish</button>
          </div>
        </div>`).join('')
    : '<div class="empty-panel" style="padding:26px;grid-column:1/-1"><p>Barcha o\'yinlar allaqachon sizning ro\'yxatingizda! 🎉</p></div>';
}

/* ===== TASTE CHART ===== */
function renderTaste() {
  const chart = $('genreChart');
  const hint = $('tasteHint');
  if (!chart) return;

  const usedIds = new Set([
    ...user.favorites,
    ...(user.downloads || []).map(download => download.gameId)
  ]);

  const tally = new Map();
  usedIds.forEach(id => {
    const game = gameById(id);
    if (!game) return;
    tally.set(game.genre, (tally.get(game.genre) || 0) + 1);
  });

  const rows = [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  if (!rows.length) {
    chart.innerHTML = '<p class="genre-empty">Sevimlilar qo\'shsangiz yoki o\'yin yuklasangiz, didlaringiz xaritasi shu yerda paydo bo\'ladi.</p>';
    if (hint) hint.textContent = 'Yangi';
    return;
  }

  const max = rows[0][1];
  chart.innerHTML = rows.map(([genre, count]) => `
    <div class="genre-row">
      <span>${escapeHTML(genre)}</span>
      <div class="genre-bar"><i data-width="${Math.round((count / max) * 100)}"></i></div>
      <b>${count}</b>
    </div>`).join('');

  if (hint) hint.textContent = rows[0][0];

  requestAnimationFrame(() => {
    chart.querySelectorAll('.genre-bar i').forEach(bar => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });
}

/* ===== FAVORITES ===== */
function renderFavorites() {
  const favorites = user.favorites.map(gameById).filter(Boolean);
  $('favoritesEmpty').hidden = favorites.length !== 0;
  $('favoritesList').innerHTML = favorites.map(game => `
    <div class="game-row">
      ${thumbHTML(game, 'game-row-cover')}
      <div class="game-row-info">
        <b>${escapeHTML(game.title)}</b>
        <small>${game.genre} · ★ ${game.rating.toFixed(1)} · ${game.size}</small>
      </div>
      <div class="game-row-actions">
        <button type="button" class="icon-btn" data-download="${game.id}">Yuklab olish ⬇</button>
        <button type="button" class="icon-btn danger" data-unfav="${game.id}">Olib tashlash</button>
      </div>
    </div>`).join('');
}

/* ===== DOWNLOADS ===== */
function renderDownloads() {
  const downloads = user.downloads || [];
  $('downloadsEmpty').hidden = downloads.length !== 0;
  $('downloadsList').innerHTML = downloads.map(download => {
    const game = gameById(download.gameId);
    if (!game) return '';
    return `
      <div class="game-row">
        ${thumbHTML(game, 'game-row-cover')}
        <div class="game-row-info">
          <b>${escapeHTML(game.title)}</b>
          <small>${formatDateTime(download.at)} · ${game.size} · ${game.platform}</small>
        </div>
        <div class="game-row-actions">
          <button type="button" class="icon-btn" data-redownload="${game.id}">Yana yuklash ⬇</button>
        </div>
      </div>`;
  }).join('');
}

/* ===== SETTINGS ===== */
function renderSettings() {
  $('profileName').value = user.name;
  $('profileEmail').value = user.email;
  $('profileBio').value = user.bio || '';

  $('avatarPicker').innerHTML = AVATARS.map(avatar => `
    <button type="button" class="avatar-option ${avatar === user.avatar ? 'active' : ''}"
      data-avatar="${avatar}" aria-label="Avatar ${avatar}">${avatar}</button>`).join('');
}

/* ===== RENDER ALL ===== */
function renderAll() {
  user = getCurrentUser();
  if (!user) return;
  renderProfile();
  renderOverview();
  renderTaste();
  renderFavorites();
  renderDownloads();
  renderSettings();
}

/* ===== TABS ===== */
function showTab(name, updateHash = true) {
  if (!PANEL_TABS.includes(name)) name = 'overview';

  document.querySelectorAll('.dash-nav [data-panel-tab]').forEach(button => {
    button.classList.toggle('active', button.dataset.panelTab === name);
  });

  PANEL_TABS.forEach(tab => {
    const panel = $('tab-' + tab);
    if (panel) panel.hidden = tab !== name;
  });

  if (updateHash) {
    try {
      history.replaceState(null, '', name === 'overview' ? location.pathname : '#' + name);
    } catch (error) {
      /* file:// ba'zi brauzerlarda replaceState'ni bloklashi mumkin */
    }
  }

  if (window.innerWidth < 900) window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== GLOBAL CLICK ===== */
document.addEventListener('click', event => {
  const tabButton = event.target.closest('[data-panel-tab]');
  if (tabButton) {
    showTab(tabButton.dataset.panelTab);
    return;
  }

  const avatarButton = event.target.closest('[data-avatar]');
  if (avatarButton) {
    const avatar = avatarButton.dataset.avatar;
    updateUser({ avatar });
    document.querySelectorAll('.avatar-option').forEach(button => {
      button.classList.toggle('active', button.dataset.avatar === avatar);
    });
    renderProfile();
    showToast('Avatar yangilandi ✨');
    return;
  }

  const downloadButton = event.target.closest('[data-download], [data-redownload], [data-recommend]');
  if (downloadButton) {
    const id = downloadButton.dataset.download || downloadButton.dataset.redownload || downloadButton.dataset.recommend;
    downloadFromPanel(gameById(id));
    return;
  }

  const unfavButton = event.target.closest('[data-unfav]');
  if (unfavButton) {
    toggleFavorite(unfavButton.dataset.unfav);
    renderAll();
    showToast('O\'yin sevimlilardan olib tashlandi.');
  }
});

/* ===== PROFILE FORM ===== */
$('profileForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('profileName').value.trim();
  const bio = $('profileBio').value.trim();
  const msg = $('profileMsg');

  if (name.length < 2) {
    msg.style.color = '#ff9aa7';
    msg.textContent = 'Ism kamida 2 ta harfdan iborat bo\'lsin.';
    return;
  }

  updateUser({ name, bio });
  renderAll();
  msg.style.color = 'var(--green)';
  msg.textContent = 'Profil muvaffaqiyatli saqlandi ✓';
  showToast('Profil yangilandi ✓');
  setTimeout(() => { msg.textContent = ''; }, 3500);
});

/* ===== PASSWORD FORM ===== */
$('passwordForm').addEventListener('submit', async event => {
  event.preventDefault();
  const msg = $('passwordMsg');
  const current = $('currentPassword').value;
  const next = $('newPassword').value;
  const confirm = $('confirmPassword').value;

  msg.style.color = '#ff9aa7';

  if (!current || !next || !confirm) {
    msg.textContent = 'Barcha maydonlarni to\'ldiring.';
    return;
  }
  if (next !== confirm) {
    msg.textContent = 'Yangi parollar mos kelmadi.';
    return;
  }

  const result = await changePassword(current, next);
  if (!result.ok) {
    msg.textContent = result.error;
    return;
  }

  event.target.reset();
  msg.style.color = 'var(--green)';
  msg.textContent = 'Parol muvaffaqiyatli yangilandi ✓';
  showToast('Parol yangilandi ✓');
  setTimeout(() => { msg.textContent = ''; }, 3500);
});

/* ===== CLEAR DOWNLOADS ===== */
$('clearDownloadsBtn').addEventListener('click', () => {
  if (!(user.downloads || []).length) {
    showToast('Tarix allaqachon bo\'sh.');
    return;
  }
  if (!window.confirm('Yuklab olishlar tarixini butunlay tozalaysizmi?')) return;
  clearDownloads();
  renderAll();
  showToast('Yuklab olishlar tarixi tozalandi.');
});

/* ===== DELETE ACCOUNT ===== */
$('deleteAccountBtn').addEventListener('click', () => {
  if (!window.confirm('Hisobingizni butunlay o\'chirmoqchimisiz? Bu amalni ortga qaytarib bo\'lmaydi.')) return;
  deleteAccount();
  window.location.href = 'auth.html';
});

/* ===== LOGOUT ===== */
$('logoutBtn').addEventListener('click', () => {
  logoutUser();
  window.location.href = 'index.html';
});

/* ===== TOP SEARCH ===== */
$('panelSearchForm').addEventListener('submit', event => {
  event.preventDefault();
  const query = $('panelSearchInput').value.trim();
  window.location.href = `index.html${query ? `?q=${encodeURIComponent(query)}` : ''}#games`;
});

/* ===== NOTIFICATIONS ===== */
$('notifBtn').addEventListener('click', () => {
  const count = (user.downloads || []).length;
  showToast(count
    ? `Sizda ${count} ta yuklab olish tarixi bor. Hammasi joyida! 🎮`
    : 'Hozircha yangi bildirishnoma yo\'q. Kutubxonani ko\'rib chiqing! 🎮');
});

/* ===== INIT ===== */
renderAll();

const initialTab = location.hash.replace('#', '');
showTab(PANEL_TABS.includes(initialTab) ? initialTab : 'overview', false);
