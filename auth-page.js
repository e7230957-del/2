/* =========================================================
   Kirish / ro'yxatdan o'tish sahifasi mantiqi
   ========================================================= */

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');
const strength = document.getElementById('strength');
const strengthText = document.getElementById('strengthText');

/* Agar allaqachon kirgan bo'lsa — panelga */
if (getCurrentUser()) {
  window.location.replace('panel.html');
}

/* ===== TABLAR ===== */
function switchTab(name, updateHash = true) {
  const isLogin = name === 'login';

  document.querySelectorAll('.auth-tabs button').forEach(button => {
    const active = button.dataset.tab === name;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });

  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;
  loginError.textContent = '';
  registerError.textContent = '';

  if (updateHash) {
    try {
      history.replaceState(null, '', isLogin ? location.pathname : '#register');
    } catch (error) {
      /* file:// ba'zi brauzerlarda replaceState'ni bloklashi mumkin */
    }
  }

  const focusTarget = isLogin ? document.getElementById('loginEmail') : document.getElementById('regName');
  if (focusTarget) setTimeout(() => focusTarget.focus(), 60);
}

document.querySelectorAll('[data-tab]').forEach(button => {
  button.addEventListener('click', () => switchTab(button.dataset.tab));
});

if (location.hash === '#register') switchTab('register', false);

/* ===== PAROLNI KO'RSATISH ===== */
document.querySelectorAll('.eye').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.target);
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = show ? '🙈' : '👁';
    button.setAttribute('aria-label', show ? 'Parolni yashirish' : 'Parolni ko\'rsatish');
  });
});

/* ===== PAROL KUCHI ===== */
document.getElementById('regPassword').addEventListener('input', event => {
  const value = event.target.value;
  let score = 0;
  if (value.length >= 6) score += 1;
  if (value.length >= 10) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  const level = value.length === 0 ? 0 : Math.min(3, Math.ceil((score / 5) * 3));
  strength.className = 'strength' + (level === 1 ? ' weak' : level === 2 ? ' medium' : level === 3 ? ' strong' : '');
  strengthText.textContent = value.length === 0
    ? ''
    : level === 1 ? 'Kuchsiz parol — kamida 6 ta belgi va raqam qo\'shing.'
    : level === 2 ? 'O\'rtacha parol — yaxshiroq bo\'lishi mumkin.'
    : 'Kuchli parol ✓';
});

/* ===== YORDAMCHI ===== */
function setError(element, message) {
  element.textContent = message;
}

function busy(button, isBusy, busyText) {
  if (isBusy) {
    button.dataset.label = button.innerHTML;
    button.innerHTML = busyText;
    button.disabled = true;
  } else {
    button.innerHTML = button.dataset.label || button.innerHTML;
    button.disabled = false;
  }
}

/* ===== KIRISH ===== */
loginForm.addEventListener('submit', async event => {
  event.preventDefault();
  setError(loginError, '');

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email.trim() || !password) {
    setError(loginError, 'Email va parolni kiriting.');
    return;
  }

  const button = loginForm.querySelector('button[type="submit"]');
  busy(button, true, 'Kirilmoqda...');

  const result = await loginUser(email, password);
  if (!result.ok) {
    busy(button, false);
    setError(loginError, result.error);
    return;
  }

  showToast(`Xush kelibsiz, ${result.user.name}! 🎮`);
  setTimeout(() => window.location.href = 'panel.html', 550);
});

/* ===== RO'YXATDAN O'TISH ===== */
registerForm.addEventListener('submit', async event => {
  event.preventDefault();
  setError(registerError, '');

  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;
  const terms = document.getElementById('regTerms').checked;

  if (!name.trim() || !email.trim() || !password || !confirm) {
    setError(registerError, 'Barcha maydonlarni to\'ldiring.');
    return;
  }
  if (password !== confirm) {
    setError(registerError, 'Parollar bir-biriga mos kelmadi.');
    return;
  }
  if (!terms) {
    setError(registerError, 'Davom etish uchun foydalanish shartlariga rozilik bering.');
    return;
  }

  const button = registerForm.querySelector('button[type="submit"]');
  busy(button, true, 'Yaratilmoqda...');

  const result = await registerUser({ name, email, password });
  if (!result.ok) {
    busy(button, false);
    setError(registerError, result.error);
    return;
  }

  showToast(`Hisobingiz yaratildi. Xush kelibsiz, ${result.user.name}! 🎉`);
  setTimeout(() => window.location.href = 'panel.html', 650);
});

/* ===== TERMS ===== */
document.getElementById('termsLink').addEventListener('click', event => {
  event.preventDefault();
  showToast('Bu demo loyiha: ma\'lumotlar faqat brauzeringizda saqlanadi va uchinchi tomonga yuborilmaydi.');
});
