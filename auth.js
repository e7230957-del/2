/* =========================================================
   O'yinlar Olami — foydalanuvchi tizimi (demo)
   Ma'lumotlar brauzer localStorage'ida saqlanadi.
   Bu haqiqiy server autentifikatsiyasi emas!
   ========================================================= */

const USERS_KEY = 'oyinlarOlami.users';
const SESSION_KEY = 'oyinlarOlami.session';
const AVATARS = ['🦊', '🐼', '🐸', '🦁', '🐯', '🐨', '👾', '🤖', '🐙', '🦄', '🐲', '🎮'];

/* ===== STORAGE ===== */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function getUsers() {
  return readJSON(USERS_KEY, []);
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;
  const user = getUsers().find(item => item.id === id);
  if (!user) localStorage.removeItem(SESSION_KEY);
  return user || null;
}

function setSession(userId) {
  localStorage.setItem(SESSION_KEY, userId);
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/* ===== PASSWORD ===== */
async function hashPassword(password) {
  const payload = 'oyinlar-olami::' + password;
  if (window.crypto && window.crypto.subtle) {
    try {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload));
      return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('');
    } catch (error) {
      /* fallback pastga tushadi */
    }
  }
  let hash = 5381;
  for (let i = 0; i < payload.length; i += 1) {
    hash = ((hash << 5) + hash) ^ payload.charCodeAt(i);
  }
  return 'fallback-' + (hash >>> 0).toString(16);
}

/* ===== AUTH ===== */
function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

async function registerUser({ name, email, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = normalizeEmail(email);

  if (cleanName.length < 2) return { ok: false, error: 'Ismingiz kamida 2 ta harfdan iborat bo\'lsin.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: 'Email manzil noto\'g\'ri kiritilgan.' };
  if (String(password).length < 6) return { ok: false, error: 'Parol kamida 6 ta belgidan iborat bo\'lsin.' };

  const users = getUsers();
  if (users.some(user => user.email === cleanEmail)) {
    return { ok: false, error: 'Bu email bilan hisob allaqachon mavjud.' };
  }

  const user = {
    id: 'usr_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: cleanName,
    email: cleanEmail,
    passwordHash: await hashPassword(password),
    avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
    bio: '',
    favorites: [],
    downloads: [],
    createdAt: Date.now()
  };

  users.push(user);
  saveUsers(users);
  setSession(user.id);
  return { ok: true, user };
}

async function loginUser(email, password) {
  const cleanEmail = normalizeEmail(email);
  const user = getUsers().find(item => item.email === cleanEmail);
  if (!user) return { ok: false, error: 'Bunday email bilan hisob topilmadi.' };

  const passwordHash = await hashPassword(password);
  if (passwordHash !== user.passwordHash) return { ok: false, error: 'Parol noto\'g\'ri. Qayta urinib ko\'ring.' };

  setSession(user.id);
  return { ok: true, user };
}

function logoutUser() {
  clearSession();
}

/* ===== PROFILE ===== */
function updateUser(patch) {
  const current = getCurrentUser();
  if (!current) return null;
  const users = getUsers();
  const index = users.findIndex(user => user.id === current.id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...patch };
  saveUsers(users);
  return users[index];
}

async function changePassword(currentPassword, newPassword) {
  const current = getCurrentUser();
  if (!current) return { ok: false, error: 'Avval tizimga kiring.' };
  if (String(newPassword).length < 6) return { ok: false, error: 'Yangi parol kamida 6 ta belgidan iborat bo\'lsin.' };

  const currentHash = await hashPassword(currentPassword);
  if (currentHash !== current.passwordHash) return { ok: false, error: 'Hozirgi parol noto\'g\'ri.' };

  updateUser({ passwordHash: await hashPassword(newPassword) });
  return { ok: true };
}

function deleteAccount() {
  const current = getCurrentUser();
  if (!current) return false;
  saveUsers(getUsers().filter(user => user.id !== current.id));
  clearSession();
  return true;
}

/* ===== FAVORITES & DOWNLOADS ===== */
function isFavorite(gameId) {
  const user = getCurrentUser();
  return Boolean(user && user.favorites.includes(Number(gameId)));
}

function toggleFavorite(gameId) {
  const user = getCurrentUser();
  if (!user) return false;
  const id = Number(gameId);
  const favorites = user.favorites.includes(id)
    ? user.favorites.filter(item => item !== id)
    : [...user.favorites, id];
  updateUser({ favorites });
  return favorites.includes(id);
}

function recordDownload(gameId) {
  const user = getCurrentUser();
  if (!user) return false;
  const downloads = [{ gameId: Number(gameId), at: Date.now() }, ...(user.downloads || [])].slice(0, 100);
  updateUser({ downloads });
  return true;
}

function clearDownloads() {
  updateUser({ downloads: [] });
}

/* ===== HELPERS ===== */
const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

function formatDate(timestamp) {
  const date = new Date(timestamp);
  return `${date.getDate()}-${UZ_MONTHS[date.getMonth()]}, ${date.getFullYear()}`;
}

function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${formatDate(timestamp)}, ${hours}:${minutes}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

/* ===== TOAST ===== */
let authToastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(authToastTimer);
  authToastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ===== HEADER USER AREA ===== */
function renderAuthArea() {
  const area = document.getElementById('authArea');
  if (!area) return;

  const user = getCurrentUser();

  if (!user) {
    area.innerHTML = '<a href="auth.html" class="btn btn-primary btn-sm auth-cta">Kirish <span>→</span></a>';
    return;
  }

  area.innerHTML = `
    <div class="user-menu" id="userMenu">
      <button type="button" class="user-chip" id="userChip" aria-haspopup="true" aria-expanded="false">
        <span class="user-avatar">${user.avatar}</span>
        <span class="user-name">${escapeHTML(user.name.split(' ')[0])}</span>
        <span class="user-chev">▾</span>
      </button>
      <div class="user-dropdown" id="userDropdown" hidden>
        <div class="dropdown-head">
          <span class="user-avatar lg">${user.avatar}</span>
          <div><b>${escapeHTML(user.name)}</b><small>${escapeHTML(user.email)}</small></div>
        </div>
        <a href="panel.html">👤 Mening panelim</a>
        <a href="panel.html#favorites">❤️ Sevimlilar <span class="mini-count">${user.favorites.length}</span></a>
        <a href="panel.html#downloads">⬇️ Yuklab olishlar <span class="mini-count">${(user.downloads || []).length}</span></a>
        <button type="button" data-logout>🚪 Chiqish</button>
      </div>
    </div>`;

  const chip = document.getElementById('userChip');
  const dropdown = document.getElementById('userDropdown');

  chip.addEventListener('click', event => {
    event.stopPropagation();
    const isOpen = !dropdown.hidden;
    dropdown.hidden = isOpen;
    chip.setAttribute('aria-expanded', String(!isOpen));
  });

  document.addEventListener('click', () => {
    if (!dropdown.hidden) {
      dropdown.hidden = true;
      chip.setAttribute('aria-expanded', 'false');
    }
  });

  dropdown.querySelector('[data-logout]').addEventListener('click', () => {
    logoutUser();
    renderAuthArea();
    if (typeof window.refreshFavorites === 'function') window.refreshFavorites();
    showToast('Hisobdan chiqdingiz. Yana kutamiz!');
  });
}

document.addEventListener('DOMContentLoaded', renderAuthArea);
