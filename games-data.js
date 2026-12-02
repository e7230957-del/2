/* =========================================================
   O'yinlar ma'lumotlari — barcha sahifalar uchun umumiy.
   Rasmlar rasmiy Steam / Rockstar CDN manzillaridan olinadi.
   Yangi o'yin qo'shish uchun GAMES massiviga element qo'shing.
   ========================================================= */

const GAMES = [
  {
    id: 1, title: 'Grand Theft Auto VI', genre: 'Action', emoji: '🌴',
    image: 'https://www.rockstargames.com/VI/_next/static/media/Official_Cover_Art_landscape.12.uu2irr.2_a.jpg?imwidth=1280',
    colors: ['#7a1f4d', '#1a0f2e'], rating: 4.9, year: 2026, size: '150 GB',
    platform: 'PS5 / Xbox / PC', version: 'v1.0', badge: 'YANGI',
    desc: 'Vice City\'ning quyoshli ko\'chalari va Leonida shtatida Jason va Lucia bilan jinoyat olamiga sho\'ng\'ing.',
    tags: ['Open World', 'Jinoyat', 'Hikoya', 'Ko\'p o\'yinchi'], url: '#'
  },
  {
    id: 2, title: 'Grand Theft Auto V', genre: 'Action', emoji: '🚗',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',
    colors: ['#1c4b3a', '#0c1a1f'], rating: 4.8, year: 2013, size: '105 GB',
    platform: 'Windows 10/11', version: 'v1.68', badge: 'TOP',
    desc: 'Los Santos shahrida uchta qahramonning hikoyasi: talonchilik, poyga va cheksiz ochiq dunyo.',
    tags: ['Open World', 'Jinoyat', 'GTA Online'], url: '#'
  },
  {
    id: 3, title: 'Red Dead Redemption 2', genre: 'Adventure', emoji: '🤠',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
    colors: ['#6b2f1f', '#1a0f14'], rating: 4.9, year: 2018, size: '115 GB',
    platform: 'Windows 10/11', version: 'v1491.50', badge: 'TOP',
    desc: 'Amerikaning so\'nggi kovboy davrida Artur Morgan bilan omon qolish va sadoqat uchun kurashing.',
    tags: ['Western', 'Open World', 'Hikoya'], url: '#'
  },
  {
    id: 4, title: 'Grand Theft Auto IV', genre: 'Action', emoji: '🗽',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/12210/header.jpg',
    colors: ['#27364a', '#0d1118'], rating: 4.6, year: 2008, size: '22 GB',
    platform: 'Windows 10/11', version: 'v1.2.0.59', badge: 'KLASSIKA',
    desc: 'Liberty City\'da muhojir Niko Bellicning qasos, do\'stlik va omon qolish haqidagi hikoyasi.',
    tags: ['Klassika', 'Jinoyat', 'Hikoya'], url: '#'
  },
  {
    id: 5, title: 'Mafia: Definitive Edition', genre: 'Action', emoji: '🎩',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1030840/header.jpg',
    colors: ['#5c3a1e', '#161018'], rating: 4.4, year: 2020, size: '50 GB',
    platform: 'Windows 10/11', version: 'v1.0', badge: '',
    desc: '1930-yillar Lost Heaven shahrida taksi haydovchisidan mafiya a\'zosiga aylaning.',
    tags: ['Mafiya', 'Hikoya', 'Remeyk'], url: '#'
  },
  {
    id: 6, title: 'Mafia III: Definitive Edition', genre: 'Action', emoji: '💣',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/360430/header.jpg',
    colors: ['#6b2a2a', '#150f18'], rating: 4.2, year: 2016, size: '50 GB',
    platform: 'Windows 10/11', version: 'v1.0', badge: '',
    desc: '1968-yil New Bordeaux\'da Linkoln Kleyn oilasini yo\'qotib, qasos olish yo\'liga kiradi.',
    tags: ['Mafiya', 'Qasos', 'Open World'], url: '#'
  },
  {
    id: 7, title: 'L.A. Noire', genre: 'Adventure', emoji: '🕵️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/110800/header.jpg',
    colors: ['#3b4552', '#0e1218'], rating: 4.5, year: 2011, size: '16 GB',
    platform: 'Windows 10/11', version: 'v1.3', badge: 'KLASSIKA',
    desc: '1947-yil Los-Anjelesda detektiv bo\'lib, jinoyatlarni tergov qiling va yuz ifodalarini o\'qing.',
    tags: ['Detektiv', 'Tergov', '1940-yillar'], url: '#'
  },
  {
    id: 8, title: 'Sleeping Dogs: Definitive Edition', genre: 'Action', emoji: '🐉',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/307690/header.jpg',
    colors: ['#7a1f2a', '#140f16'], rating: 4.4, year: 2014, size: '20 GB',
    platform: 'Windows 10/11', version: 'v1.0', badge: '',
    desc: 'Gonkongda yashirin politsiya agenti bo\'lib, triada ichida ishlang va shaharni qutqaring.',
    tags: ['Gonkong', 'Triada', 'Jang'], url: '#'
  },
  {
    id: 9, title: 'Watch Dogs 2', genre: 'Action', emoji: '💻',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/447040/header.jpg',
    colors: ['#1f4d5c', '#0a1418'], rating: 4.3, year: 2016, size: '50 GB',
    platform: 'Windows 10/11', version: 'v1.17', badge: '',
    desc: 'San-Fransiskoda hackerlar guruhi bilan korporatsiyalarga va kuzatuv tizimlariga qarshi kurashing.',
    tags: ['Hacker', 'Open World', 'Texnologiya'], url: '#'
  },
  {
    id: 10, title: 'Cyberpunk 2077', genre: 'RPG', emoji: '🌃',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
    colors: ['#6b5c1f', '#141018'], rating: 4.6, year: 2020, size: '70 GB',
    platform: 'Windows 10/11', version: 'v2.2', badge: 'TOP',
    desc: 'Night City\'da kelajak texnologiyalari, tanani modifikatsiya qilish va korporativ fitnalar olamida yashang.',
    tags: ['RPG', 'Kelajak', 'Open World'], url: '#'
  },
  {
    id: 11, title: 'Days Gone', genre: 'Adventure', emoji: '🏍️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1259420/header.jpg',
    colors: ['#2b4a2f', '#0c1410'], rating: 4.2, year: 2019, size: '70 GB',
    platform: 'Windows 10/11', version: 'v1.0', badge: '',
    desc: 'Zombi apokalipsisidan keyin Deacon St. John bo\'lib, keng ochiq dunyoda omon qoling.',
    tags: ['Zombi', 'Omon qolish', 'Open World'], url: '#'
  },
  {
    id: 12, title: 'Max Payne 3', genre: 'Shooter', emoji: '🔫',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/204100/header.jpg',
    colors: ['#4a2a2a', '#120f14'], rating: 4.5, year: 2012, size: '35 GB',
    platform: 'Windows 10/11', version: 'v1.0.0.255', badge: 'KLASSIKA',
    desc: 'San-Paulo ko\'chalarida o\'z o\'tmishi bilan kurashayotgan detektiv sifatida jang qiling.',
    tags: ['Shooter', 'Slow-mo', 'Hikoya'], url: '#'
  },
  {
    id: 13, title: 'Far Cry 5', genre: 'Shooter', emoji: '⛪',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/552520/header.jpg',
    colors: ['#4a5c1f', '#101408'], rating: 4.3, year: 2018, size: '50 GB',
    platform: 'Windows 10/11', version: 'v1.0', badge: '',
    desc: 'Montana\'dagi Hope County\'da diniy kultga qarshi kurashing va mahalliy aholini ozod qiling.',
    tags: ['Shooter', 'Open World', 'Kult'], url: '#'
  },
  {
    id: 14, title: 'Yakuza 0', genre: 'RPG', emoji: '🎴',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/638970/header.jpg',
    colors: ['#5c1f3a', '#120d16'], rating: 4.7, year: 2015, size: '25 GB',
    platform: 'Windows 10/11', version: 'v1.0', badge: '',
    desc: '1988-yil Tokio va Osakada yakuza olamiga kirib boradigan jinoyat dramasi va jangovar sarguzasht.',
    tags: ['Yakuza', 'Tokio', 'Jang'], url: '#'
  },
  {
    id: 15, title: 'Uncharted: Legacy of Thieves', genre: 'Adventure', emoji: '🏴‍☠️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg',
    colors: ['#5c4a1f', '#141008'], rating: 4.8, year: 2022, size: '100 GB',
    platform: 'Windows 10/11', version: 'v1.4', badge: 'TOP',
    desc: 'Nate va Chloe bilan xazina izlab dunyo bo\'ylab sarguzashtga chiqing va qadimiy sirlarni oching.',
    tags: ['Sarguzasht', 'Xazina', 'Hikoya'], url: '#'
  },
  {
    id: 16, title: 'Ghost of Tsushima', genre: 'Adventure', emoji: '⚔️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg',
    colors: ['#4a1f1f', '#120c0c'], rating: 4.8, year: 2020, size: '75 GB',
    platform: 'Windows 10/11', version: 'v1053.0', badge: 'TOP',
    desc: 'XIII asrda samuray Jin Sakai bo\'lib, mo\'g\'ullar bosqinidan Tsushima orolini himoya qiling.',
    tags: ['Samuray', 'Open World', 'Jang'], url: '#'
  },
  {
    id: 17, title: "Assassin's Creed Shadows", genre: 'Action', emoji: '🏯',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3159330/header.jpg',
    colors: ['#5c1f2a', '#120d12'], rating: 4.6, year: 2025, size: '115 GB',
    platform: 'Windows 10/11', version: 'v1.0', badge: 'YANGI',
    desc: 'XVI asr Yaponiyasida samuray Yasuke va shinobi Naoe bo\'lib, feodal Yaponiyaning sirlarini oching.',
    tags: ['Yaponiya', 'Samuray', 'Open World'], url: '#'
  },
  {
    id: 18, title: "Assassin's Creed Mirage", genre: 'Action', emoji: '🏜️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3035570/header.jpg',
    colors: ['#6b4a1f', '#150f0a'], rating: 4.4, year: 2023, size: '40 GB',
    platform: 'Windows 10/11', version: 'v1.0.6', badge: 'YANGI',
    desc: 'IX asr Bag\'dodida Basim bo\'lib, yashirin birodarlik safiga qo\'shiling va shahar sirlarini oching.',
    tags: ['Bagʻdod', 'Yashirin', 'Aksiya'], url: '#'
  },
  {
    id: 19, title: "Assassin's Creed Valhalla", genre: 'RPG', emoji: '🛡️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2208920/header.jpg',
    colors: ['#2b4a5c', '#0c1218'], rating: 4.5, year: 2020, size: '160 GB',
    platform: 'Windows 10/11', version: 'v1.7.0', badge: 'TOP',
    desc: 'IX asrda viking jangchisi Eivor bo\'lib, Angliyani zabt eting va klaningiz uchun yangi uy quring.',
    tags: ['Viking', 'Open World', 'RPG'], url: '#'
  },
  {
    id: 20, title: "Assassin's Creed Odyssey", genre: 'RPG', emoji: '🏛️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/812140/header.jpg',
    colors: ['#5c4a1f', '#141008'], rating: 4.7, year: 2018, size: '100 GB',
    platform: 'Windows 10/11', version: 'v1.5.6', badge: 'TOP',
    desc: 'Qadimgi Yunonistonda yollanma askar bo\'lib, Peloponnes urushi davrida afsonaviy sarguzashtlarni boshdan kechiring.',
    tags: ['Yunoniston', 'Open World', 'RPG'], url: '#'
  },
  {
    id: 21, title: "Assassin's Creed Origins", genre: 'RPG', emoji: '🐪',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/582160/header.jpg',
    colors: ['#6b5c1f', '#141008'], rating: 4.6, year: 2017, size: '60 GB',
    platform: 'Windows 10/11', version: 'v1.5.3', badge: 'TOP',
    desc: 'Qadimgi Misrda Bayek bo\'lib, birodarlikning ilk ildizlarini yarating va fir\'avnlar sirlarini oching.',
    tags: ['Misr', 'Piramidalar', 'Open World'], url: '#'
  },
  {
    id: 22, title: "Assassin's Creed Syndicate", genre: 'Action', emoji: '🕰️',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/368500/header.jpg',
    colors: ['#3b3b4a', '#0e0e14'], rating: 4.3, year: 2015, size: '50 GB',
    platform: 'Windows 10/11', version: 'v1.5', badge: '',
    desc: '1868-yil Londonida egizaklar Jacob va Evie Frye bo\'lib, templiyerlar nazoratini yo\'q qiling.',
    tags: ['London', 'Viktoriya davri', 'Jang'], url: '#'
  },
  {
    id: 23, title: "Assassin's Creed Unity", genre: 'Action', emoji: '🗼',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/289650/header.jpg',
    colors: ['#27364a', '#0d1118'], rating: 4.2, year: 2014, size: '50 GB',
    platform: 'Windows 10/11', version: 'v1.5.0', badge: '',
    desc: 'Fransuz inqilobi davrida Parijda Arno bo\'lib, buyuk fitnani fosh qiling va birodarlikni tiklang.',
    tags: ['Parij', 'Inqilob', 'Koʻp oʻyinchi'], url: '#'
  },
  {
    id: 24, title: "Assassin's Creed IV Black Flag", genre: 'Adventure', emoji: '⛵',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/242050/header.jpg',
    colors: ['#1f4d5c', '#0a1418'], rating: 4.7, year: 2013, size: '30 GB',
    platform: 'Windows 10/11', version: 'v1.07', badge: 'KLASSIKA',
    desc: 'XVIII asr Karib dengizida qaroqchi Edward Kenway bo\'lib, kemangizni boshqarib xazina va erkinlik ortidan yuring.',
    tags: ['Qaroqchilar', 'Karib dengizi', 'Dengiz jangi'], url: '#'
  }
];

/* ===== STEAM PORTRAIT MUQOVALARI ===== */
const STEAM_IDS = {
  2: 271590,
  3: 1174180,
  4: 12210,
  5: 1030840,
  6: 360430,
  7: 110800,
  8: 307690,
  9: 447040,
  10: 1091500,
  11: 1259420,
  12: 204100,
  13: 552520,
  14: 638970,
  15: 1659420,
  16: 2215430,
  17: 3159330,
  18: 3035570,
  19: 2208920,
  20: 812140,
  21: 582160,
  22: 368500,
  23: 289650,
  24: 242050
};

/* Ba'zi o'yinlarda standart muqova fayli mavjud emas — muqobil rasm ishlatiladi */
const STEAM_ASSET_OVERRIDES = {
  17: { image: 'header.jpg' },
  18: { image: 'header.jpg' }
};

GAMES.forEach(game => {
  const steamId = STEAM_IDS[game.id];
  if (steamId) {
    const override = STEAM_ASSET_OVERRIDES[game.id] || {};
    game.steam = steamId;
    game.image = `https://cdn.cloudflare.steamstatic.com/steam/apps/${steamId}/${override.image || 'capsule_616x353.jpg'}`;
    game.portrait = `https://cdn.cloudflare.steamstatic.com/steam/apps/${steamId}/${override.portrait || 'library_600x900_2x.jpg'}`;
  }
});

function gamePortrait(game) {
  return game.portrait || game.image;
}

/* ===== KATEGORIYALAR (janrlardan avtomatik) ===== */
const GENRE_ICONS = {
  Action: '💥',
  Adventure: '🗺️',
  RPG: '🗡️',
  Shooter: '🎯',
  Strategy: '🧠',
  Racing: '🏁',
  Sports: '🏆',
  Puzzle: '🧩'
};

const GENRE_ORDER = ['Action', 'Adventure', 'RPG', 'Shooter', 'Strategy', 'Racing', 'Puzzle', 'Sports'];
const GENRES = [...new Set(GAMES.map(game => game.genre))]
  .sort((a, b) => GENRE_ORDER.indexOf(a) - GENRE_ORDER.indexOf(b));

const CATEGORIES = [
  { name: 'Barchasi', icon: '🎮', count: GAMES.length },
  ...GENRES.map(name => ({
    name,
    icon: GENRE_ICONS[name] || '🎮',
    count: GAMES.filter(game => game.genre === name).length
  }))
];
