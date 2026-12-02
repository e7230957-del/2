# O'yinlar Olami 🎮

O'zbek tilidagi o'yin kutubxonasi: 24 ta haqiqiy o'yin, rasmiy muqova rasmlari, 3D hover animatsiyalar, ro'yxatdan o'tish/kirish va har bir foydalanuvchi uchun shaxsiy panel. Sof HTML, CSS va JavaScript — hech qanday kutubxona yoki o'rnatish talab qilmaydi.

## O'yinlar

Grand Theft Auto VI, Grand Theft Auto V, Grand Theft Auto IV, Red Dead Redemption 2, Mafia: Definitive Edition, Mafia III, L.A. Noire, Sleeping Dogs, Watch Dogs 2, Cyberpunk 2077, Days Gone, Max Payne 3, Far Cry 5, Yakuza 0, Uncharted: Legacy of Thieves, Ghost of Tsushima va 8 ta Assassin's Creed o'yini (Shadows, Mirage, Valhalla, Odyssey, Origins, Syndicate, Unity, IV Black Flag).

> Muqova rasmlari rasmiy Steam va Rockstar Games CDN manzillaridan yuklanadi. Rasmlar o'z egalariga tegishli va bu yerda faqat demo maqsadida ishlatilgan. Internet bo'lmasa, kartalarda zaxira emoji ko'rinadi.

## Sahifalar

| Fayl | Vazifasi |
| --- | --- |
| `index.html` | Bosh sahifa: qidiruv, kategoriya filtri, 3D o'yin kartalari |
| `auth.html` | Kirish va ro'yxatdan o'tish |
| `panel.html` | Shaxsiy panel: sevimlilar, tarix, sozlamalar |
| `styles.css` | Umumiy dizayn va 3D hover effektlari |
| `account.css` | Auth va panel sahifalari dizayni |
| `games-data.js` | Barcha o'yinlar ma'lumotlari |
| `auth.js` | Foydalanuvchi tizimi (localStorage) |
| `app.js` | Bosh sahifa mantiqi |
| `auth-page.js` | Kirish/ro'yxatdan o'tish mantiqi |
| `panel.js` | Panel mantiqi |

## Imkoniyatlar

- **3D hover**: o'yin kartalari va kategoriyalar sichqoncha harakatiga qarab egiladi, yorug'lik porlashi paydo bo'ladi.
- **Parallax**: bosh sahifadagi 3D kartalar sichqonchaga ergashadi.
- **Qidiruv, filtr, saralash**: janr, baho, yil va hajm bo'yicha.
- **Sevimlilar**: yurakcha (♡) tugmasi orqali saqlash.
- **Kirish / ro'yxatdan o'tish**: validatsiya, parol kuchi indikatori, parolni ko'rsatish.
- **Shaxsiy panel**: statistika, sevimlilar, yuklab olishlar tarixi, tavsiyalar.
- **Sozlamalar**: ism, bio, avatar, parolni o'zgartirish, hisobni o'chirish.
- **Mobil moslashuv**: telefon va planshetlarda ham qulay.

## Ishga tushirish

`index.html` faylini brauzerda oching.

Agar biron sabab bilan `file://` rejimida ma'lumotlar sahifalar orasida saqlanmasa, lokal server ishlating:

```bash
python -m http.server 8000
```

So'ng `http://localhost:8000` manziliga kiring.

## Demo hisob

Ro'yxatdan o'tish sahifasida o'zingizning hisobingizni yaratishingiz mumkin. Ma'lumotlar brauzerning `localStorage` xotirasida saqlanadi.

> ⚠️ **Muhim**: bu demo autentifikatsiya. Parollar SHA-256 bilan xeshlanadi, lekin baribir brauzer ichida saqlanadi va haqiqiy server xavfsizligini ta'minlamaydi. Haqiqiy loyiha uchun backend (masalan, Node.js + ma'lumotlar bazasi) kerak.

Ma'lumotlarni tozalash uchun brauzer konsolida:

```js
localStorage.removeItem('oyinlarOlami.users');
localStorage.removeItem('oyinlarOlami.session');
```

## O'yin qo'shish

`games-data.js` faylidagi `GAMES` massiviga yangi obyekt qo'shing:

```js
{
  id: 17,
  title: 'O\'yin nomi',
  genre: 'Action',                  // Action, RPG, Shooter, Strategy, Racing, Adventure, Puzzle, Sports
  emoji: '🎮',                      // rasm yuklanmasa ko'rinadigan zaxira
  image: 'https://.../capsule_616x353.jpg',   // karta uchun gorizontal rasm
  portrait: 'https://.../library_600x900_2x.jpg', // modal uchun vertikal rasm (ixtiyoriy)
  colors: ['#2b1b5e', '#101630'],   // karta foni gradienti
  rating: 4.7,
  year: 2026,
  size: '2.5 GB',
  platform: 'Windows 10/11',
  version: 'v1.0',
  badge: 'YANGI',                   // YANGI, TOP, KLASSIKA yoki bo'sh
  desc: 'Qisqa tavsif.',
  tags: ['Hikoya', 'HD'],
  url: 'downloads/oyin-nomi.zip'    // haqiqiy yuklab olish havolasi
}
```

Kategoriyalar `CATEGORIES` massivida avtomatik hisoblanadi.

## Yuklab olish havolalari

Hozircha barcha o'yinlarning `url` maydoni `'#'` (demo rejim). Haqiqiy faylni `downloads/` papkasiga qo'yib yozing:

```js
url: 'downloads/mening-oyinim.zip'
```

Tashqi havola ham ishlaydi:

```js
url: 'https://example.com/oyin.zip'
```

Faqat tarqatish huquqiga ega bo'lgan fayllardan foydalaning.
# 2
