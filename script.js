/* ==========================================
   STREAMVIBE — APPLICATION SCRIPT (script.js)
   Desktop & Mobile (iPhone 18 Pro Max) SPA Logic
   ========================================== */

// Urutan warna kartu persis referensi gambar desain
const cardColorClasses = [
  'thumb-red-bright',
  'thumb-grey-mid',
  'thumb-red-deep',
  'thumb-grey-dark',
  'thumb-red-crimson'
];

// Data "Lanjutkan Menonton" (Desktop 1 & Mobile Beranda)
const continueWatchingData = [
  {
    id: 'arcane-echoes',
    title: 'Arcane Echoes',
    subtitle: 'Eps 4 • 18m tersisa',
    colorClass: 'thumb-red-deep',
    genre: 'Fantasy',
    year: '2026',
    duration: '8 Eps',
    rating: '8.9',
    match: '96% Cocok',
    synopsis: 'Pertarungan klan sihir kuno di dunia steampunk yang berada di ambang kehancuran akibat artefak terlarang.'
  },
  {
    id: 'silent-orbit',
    title: 'Silent Orbit',
    subtitle: 'Eps 2 • 35m tersisa',
    colorClass: 'thumb-grey-mid',
    genre: 'Thriller',
    year: '2025',
    duration: '1j 52m',
    rating: '8.7',
    match: '95% Cocok',
    synopsis: 'Seorang teknisi stasiun luar angkasa terjebak sendirian ketika sinyal komunikasi dengan Bumi terputus secara misterius.'
  },
  {
    id: 'jakarta-2099',
    title: 'Jakarta 2099',
    subtitle: 'Eps 7 • 9m tersisa',
    colorClass: 'thumb-red-bright',
    genre: 'Cyberpunk',
    year: '2026',
    duration: '2j 08m',
    rating: '9.1',
    match: '94% Cocok',
    synopsis: 'Detektif siber menelusuri konspirasi sindikat AI bawah tanah di tengah gemerlap neon megapolitan Jakarta tahun 2099.'
  }
];

// Data "Dipilih Khusus Untukmu" di Beranda - Semua
const chosenForYouHome = [
  { id: 'neon-horizon', match: '98% Cocok', colorClass: 'thumb-red-bright' },
  { id: 'shadow-protocol', match: '95% Cocok', colorClass: 'thumb-grey-mid' },
  { id: 'jakarta-2099', match: '92% Cocok', colorClass: 'thumb-red-deep' },
  { id: 'solaris-drift', match: '89% Cocok', colorClass: 'thumb-grey-dark' }
];

// Katalog Film per Genre (Horror, Komedi, Action, Drama)
const genreCatalog = {
  Horror: [
    { id: 'heretic-2024', title: 'Kijsada Paradise (2026)', match: '98% Cocok', rating: '4.3', duration: '1j 54m', year: '2024', genre: 'Horror', image: 'images/horror1.jpg' },
    { id: 'longlegs-2024', title: 'Other Mommy (2026)', match: '95% Cocok', rating: '5.8', duration: '1j 48m', year: '2024', genre: 'Horror', image: 'images/horror2.png' },
    { id: 'backrooms-2026', title: 'New Group (2026)', match: '93% Cocok', rating: '6.5', duration: '2j 02m', year: '2026', genre: 'Horror', image: 'images/horror3.jpg' },
    { id: 'the-monkey-2025', title: 'Beware Boiúna (2026)', match: '91% Cocok', rating: '6.2', duration: '1j 41m', year: '2025', genre: 'Horror', image: 'images/horror4.jpg' },
    { id: 'talk-to-me-2024', title: 'Resident Evil (2026)', match: '90% Cocok', rating: '7.3', duration: '1j 50m', year: '2024', genre: 'Horror', image: 'images/horror5.jpg' },
    { id: 'ugly-stepsister-2025', title: 'The Cursed: Insatiable Desires', match: '89% Cocok', rating: '5.6', duration: '1j 38m', year: '2025', genre: 'Horror' },
    { id: 'companion-2025', title: 'The Red Shoes (2005)', match: '87% Cocok', rating: '6.0', duration: '1j 56m', year: '2025', genre: 'Horror' },
    { id: '28-years-later-2025', title: 'The Omen (1976)', match: '86% Cocok', rating: '7.4', duration: '1j 44m', year: '2025', genre: 'Horror' },
    { id: 'weapons-2025', title: 'Siccîn 9 (2026)', match: '84% Cocok', rating: '2.0', duration: '1j 35m', year: '2025', genre: 'Horror' },
    { id: 'sinners-2025', title: 'The Chosen: Forbidden Cave', match: '90% Cocok', rating: '5.9', duration: '1j 50m', year: '2025', genre: 'Horror' }
  ],
  Komedi: [
    { id: 'shaun-of-the-dead', title: 'Shaun of the Dead (2004)', match: '97% Cocok', rating: '9.1', duration: '1j 45m', year: '2004', genre: 'Komedi' },
    { id: 'the-hangover', title: 'The Hangover (2009)', match: '95% Cocok', rating: '8.8', duration: '1j 52m', year: '2009', genre: 'Komedi' },
    { id: 'a-real-pain', title: 'A Real Pain (2024/2025)', match: '92% Cocok', rating: '8.7', duration: '1j 39m', year: '2025', genre: 'Komedi' },
    { id: 'freakier-friday', title: 'Freakier Friday (2025)', match: '90% Cocok', rating: '8.6', duration: '1j 48m', year: '2025', genre: 'Komedi' },
    { id: 'the-bad-guys-2', title: 'The Bad Guys 2 (2025)', match: '89% Cocok', rating: '8.4', duration: '1j 34m', year: '2025', genre: 'Komedi' },
    { id: 'superbad-2007', title: 'Superbad (2007)', match: '88% Cocok', rating: '8.3', duration: '1j 40m', year: '2007', genre: 'Komedi' },
    { id: 'groundhog-day', title: 'Groundhog Day (1993)', match: '86% Cocok', rating: '8.2', duration: '1j 37m', year: '1993', genre: 'Komedi' },
    { id: 'the-truman-show', title: 'The Truman Show (1998)', match: '85% Cocok', rating: '8.0', duration: '1j 50m', year: '1998', genre: 'Komedi' },
    { id: 'airplane-1980', title: 'Airplane! (1980)', match: '83% Cocok', rating: '7.9', duration: '1j 42m', year: '1980', genre: 'Komedi' },
    { id: 'zootopia-2', title: 'Zootopia 2 (Akhir 2025)', match: '89% Cocok', rating: '8.4', duration: '1j 34m', year: '2025', genre: 'Komedi' }
  ],
  Action: [
    { id: 'neon-horizon', title: 'Neon Horizon', match: '99% Cocok', rating: '9.4', duration: '2j 14m', year: '2026', genre: 'Sci-Fi, Cyberpunk' },
    { id: 'shadow-protocol', title: 'Shadow Protocol', match: '96% Cocok', rating: '9.0', duration: '1j 58m', year: '2026', genre: 'Action' },
    { id: 'jakarta-2099', title: 'Jakarta 2099', match: '94% Cocok', rating: '9.1', duration: '2j 08m', year: '2026', genre: 'Cyberpunk' },
    { id: 'target-utama', title: 'Target Utama', match: '92% Cocok', rating: '8.8', duration: '1j 55m', year: '2025', genre: 'Action' },
    { id: 'operasi-senyap-1', title: 'Operasi Senyap', match: '90% Cocok', rating: '8.7', duration: '2j 04m', year: '2025', genre: 'Action' },
    { id: 'peluru-merah', title: 'Peluru Merah', match: '88% Cocok', rating: '8.5', duration: '1j 49m', year: '2025', genre: 'Action' },
    { id: 'batas-waktu', title: 'Batas Waktu', match: '87% Cocok', rating: '8.4', duration: '1j 52m', year: '2025', genre: 'Action' },
    { id: 'aksi-malam', title: 'Aksi Malam', match: '85% Cocok', rating: '8.2', duration: '1j 46m', year: '2024', genre: 'Action' },
    { id: 'kode-hitam', title: 'Kode Hitam', match: '84% Cocok', rating: '8.1', duration: '2j 01m', year: '2024', genre: 'Action' },
    { id: 'operasi-senyap-2', title: 'Operasi Senyap', match: '90% Cocok', rating: '8.7', duration: '2j 04m', year: '2025', genre: 'Action' }
  ],
  Drama: [
    { id: 'forrest-gump', title: 'Forrest Gump (1994)', match: '99% Cocok', rating: '9.4', duration: '2j 14m', year: '1994', genre: 'Drama' },
    { id: 'schindlers-list', title: "Schindler's List (1993)", match: '96% Cocok', rating: '9.0', duration: '1j 58m', year: '1993', genre: 'Drama' },
    { id: 'interstellar-2014', title: 'Interstellar (2014)', match: '94% Cocok', rating: '9.1', duration: '2j 08m', year: '2014', genre: 'Drama, Sci-Fi' },
    { id: 'good-will-hunting', title: 'Good Will Hunting (1997)', match: '92% Cocok', rating: '8.8', duration: '1j 55m', year: '1997', genre: 'Drama' },
    { id: 'dead-poets-society', title: 'Dead Poets Society (1989)', match: '90% Cocok', rating: '8.7', duration: '2j 04m', year: '1989', genre: 'Drama' },
    { id: 'a-beautiful-mind', title: 'A Beautiful Mind (2001)', match: '88% Cocok', rating: '8.5', duration: '1j 49m', year: '2001', genre: 'Drama' },
    { id: 'the-green-mile', title: 'The Green Mile (1999)', match: '87% Cocok', rating: '8.4', duration: '1j 52m', year: '1999', genre: 'Drama' },
    { id: 'little-women-2019', title: 'Little Women (2019)', match: '85% Cocok', rating: '8.2', duration: '1j 46m', year: '2019', genre: 'Drama' },
    { id: 'kode-hitam-drama', title: 'Kode Hitam', match: '84% Cocok', rating: '8.1', duration: '2j 01m', year: '2024', genre: 'Drama' },
    { id: 'operasi-senyap-drama', title: 'Operasi Senyap', match: '90% Cocok', rating: '8.7', duration: '2j 04m', year: '2025', genre: 'Drama' }
  ]
};

// Data "Populer Minggu Ini" di Halaman Explore (Desktop 4 & Mobile Explore)
const popularWeeklyData = [
  {
    id: 'neon-horizon',
    rank: '#1',
    title: 'NEON HORIZON',
    meta: 'Sci-Fi • 2j 14m • ★ 9.4',
    genre: 'Sci-Fi, Cyberpunk',
    duration: '2j 14m',
    rating: '9.4',
    year: '2026',
    colorClass: 'thumb-popular-maroon',
    synopsis: 'Di kota metropolitan neo-Jakarta tahun 2099, seorang kurir data menemukan chip memori terlarang yang mengancam kekuasaan korporasi raksasa dan memaksanya bertahan hidup.'
  },
  {
    id: 'shadow-protocol',
    rank: '#2',
    title: 'SHADOW PROTOCOL',
    meta: 'Action • 1j 58m • ★ 8.9',
    genre: 'Action, Espionage',
    duration: '1j 58m',
    rating: '8.9',
    year: '2026',
    colorClass: 'thumb-popular-maroon',
    synopsis: 'Agen rahasia elit harus membongkar operasi bayangan internasional sebelum sistem pertahanan satelit global diambil alih.'
  },
  {
    id: 'solaris-drift',
    rank: '#3',
    title: 'SOLARIS DRIFT',
    meta: 'Thriller • 2j 05m • ★ 8.7',
    genre: 'Thriller, Sci-Fi',
    duration: '2j 05m',
    rating: '8.7',
    year: '2025',
    colorClass: 'thumb-popular-maroon',
    synopsis: 'Ekspedisi menuju orbit matahari berubah menjadi perlombaan bertahan hidup ketika badai magnetik melumpuhkan kapal induk.'
  }
];

// Daftar Simpan Awal (Desktop 6 & Mobile Simpan)
let savedMoviesList = [
  {
    id: 'neon-horizon',
    title: 'NEON HORIZON',
    meta: 'Sci-Fi • 2j 14m • ★ 9.4',
    status: 'Tersimpan',
    colorClass: 'thumb-red-bright',
    year: '2026',
    genre: 'Sci-Fi, Cyberpunk',
    duration: '2j 14m',
    rating: '9.4'
  },
  {
    id: 'jakarta-2099',
    title: 'JAKARTA 2099',
    meta: 'Cyberpunk • 7 Eps • ★ 9.1',
    status: 'Offline 1.8 GB',
    colorClass: 'thumb-red-deep',
    year: '2026',
    genre: 'Cyberpunk',
    duration: '2j 08m',
    rating: '9.1'
  },
  {
    id: 'arcane-echoes',
    title: 'ARCANE ECHOES',
    meta: 'Fantasy • 8 Eps • ★ 8.9',
    status: 'Tersimpan',
    colorClass: 'thumb-grey-mid',
    year: '2026',
    genre: 'Fantasy',
    duration: '8 Eps',
    rating: '8.9'
  },
  {
    id: 'silent-orbit',
    title: 'SILENT ORBIT',
    meta: 'Thriller • 1j 52m • ★ 8.7',
    status: 'Offline 1.4 GB',
    colorClass: 'thumb-grey-dark',
    year: '2025',
    genre: 'Thriller',
    duration: '1j 52m',
    rating: '8.7'
  }
];

// Data Slide Unggulan Hero Banner (Oversized Backdrop)
const heroSlidesData = [
  {
    id: 'neon-horizon',
    badge: '● LIVE PREMIERE',
    tagline: 'Survive the outbreak.',
    titleLogo: 'images/re-title.png',
    titleText: 'RESIDENT EVIL',
    backdrop: 'images/hero-re.jpg',
    rating: '9.4',
    year: '2026',
    duration: '1j 50m',
    genreLabel: 'Horror, Survival, 4K HDR',
    synopsis: 'Ketika wabah biologis mematikan melumpuhkan Raccoon City dan mengubah penghuninya menjadi ancaman mengerikan, sekelompok penyintas harus menembus kegelapan malam sebelum fajar tiba.'
  },
  {
    id: 'heretic-2024',
    badge: '98% COCOK',
    tagline: 'Tidak ada jalan keluar dari surga yang terkutuk.',
    titleLogo: null,
    titleText: 'KIJSADA PARADISE',
    backdrop: 'images/horror1.jpg',
    rating: '9.2',
    year: '2026',
    duration: '1j 54m',
    genreLabel: 'Horror, Mystery, 4K HDR',
    synopsis: 'Sebuah ekspedisi ke pulau terpencil mengungkap ritual kuno yang menguji batas kewarasan setiap pengunjung yang berani melangkah masuk.'
  },
  {
    id: 'the-monkey-2025',
    badge: 'TRENDING #2',
    tagline: 'Jangan biarkan perairan gelap memanggil namamu.',
    titleLogo: null,
    titleText: 'BEWARE BOIÚNA',
    backdrop: 'images/horror4.jpg',
    rating: '8.7',
    year: '2026',
    duration: '1j 41m',
    genreLabel: 'Horror, Folklore, 4K HDR',
    synopsis: 'Legenda ular raksasa Amazon bangkit dari kedalaman sungai berkabut, memaksa penduduk tepian hutan berjuang mempertahankan hidup mereka.'
  },
  {
    id: 'backrooms-2026',
    badge: 'EXCLUSIVE',
    tagline: 'Satu undangan grup mengubah segalanya.',
    titleLogo: null,
    titleText: 'NEW GROUP',
    backdrop: 'images/horror3.jpg',
    rating: '8.8',
    year: '2026',
    duration: '2j 02m',
    genreLabel: 'Horror, Thriller, 4K HDR',
    synopsis: 'Para siswa yang tergabung dalam ruang obrolan misterius mulai mengalami teror berantai di dunia nyata yang tak bisa mereka hentikan.'
  }
];

// State Aplikasi
let currentView = 'beranda';
let previousView = 'beranda';
let currentGenreTab = 'Semua';
let currentWatchMovieId = 'neon-horizon';
let currentHeroMovieId = 'neon-horizon';
let currentHeroSlideIndex = 0;
let isVideoPlaying = false;

// ==========================================
// HELPER PENCARIAN FILM BERDASARKAN ID
// ==========================================
function findMovieById(movieId) {
  if (movieId === 'neon-horizon') {
    return {
      id: 'neon-horizon',
      title: 'NEON HORIZON',
      year: '2026',
      genre: 'Sci-Fi, Cyberpunk',
      duration: '2j 14m',
      rating: '9.4',
      badge: '4K HDR',
      colorClass: 'thumb-red-bright',
      synopsis: 'Di kota metropolitan neo-Jakarta tahun 2099, seorang kurir data menemukan chip memori terlarang yang mengancam kekuasaan korporasi raksasa dan memaksanya bertahan hidup.'
    };
  }

  for (const item of popularWeeklyData) {
    if (item.id === movieId) {
      return {
        id: item.id,
        title: item.title,
        year: item.year || '2026',
        genre: item.genre,
        duration: item.duration,
        rating: item.rating,
        badge: '4K HDR',
        colorClass: item.colorClass,
        synopsis: item.synopsis
      };
    }
  }

  for (const item of continueWatchingData) {
    if (item.id === movieId) {
      return {
        id: item.id,
        title: item.title.toUpperCase(),
        year: item.year || '2026',
        genre: item.genre,
        duration: item.duration,
        rating: item.rating,
        badge: item.match || '4K HDR',
        colorClass: item.colorClass,
        synopsis: item.synopsis
      };
    }
  }

  for (const genreKey of Object.keys(genreCatalog)) {
    const found = genreCatalog[genreKey].find(m => m.id === movieId);
    if (found) {
      return {
        id: found.id,
        title: found.title.replace(/\s*\(.*?\)\s*/g, '').toUpperCase(),
        year: found.year || '2025',
        genre: found.genre,
        duration: found.duration,
        rating: found.rating,
        badge: found.match || '4K HDR',
        colorClass: 'thumb-red-bright',
        synopsis: `Kisah menegangkan dalam ${found.title} yang menghadirkan atmosfer mendalam, konflik tak terduga, dan sinematografi memukau sepanjang ${found.duration}.`
      };
    }
  }

  const saved = savedMoviesList.find(m => m.id === movieId);
  if (saved) {
    return {
      id: saved.id,
      title: saved.title,
      year: saved.year || '2026',
      genre: saved.genre || 'Sci-Fi',
      duration: saved.duration || '2j 05m',
      rating: saved.rating || '9.0',
      badge: '4K HDR',
      colorClass: saved.colorClass,
      synopsis: 'Di kota metropolitan neo-Jakarta tahun 2099, seorang kurir data menemukan chip memori terlarang yang mengancam kekuasaan korporasi raksasa dan memaksanya bertahan hidup.'
    };
  }

  return {
    id: movieId,
    title: 'NEON HORIZON',
    year: '2026',
    genre: 'Sci-Fi, Cyberpunk',
    duration: '2j 14m',
    rating: '9.4',
    badge: '4K HDR',
    colorClass: 'thumb-red-bright',
    synopsis: 'Di kota metropolitan neo-Jakarta tahun 2099, seorang kurir data menemukan chip memori terlarang yang mengancam kekuasaan korporasi raksasa dan memaksanya bertahan hidup.'
  };
}

// ==========================================
// RENDER & UI STATE FUNCTIONS
// ==========================================

function updateNavbarActiveState() {
  const navIds = ['beranda', 'explore', 'simpan'];
  const activeNav = currentView === 'watch' ? 'beranda' : currentView;

  // 1. Desktop Top Navbar
  navIds.forEach(id => {
    const btn = document.getElementById(`nav-${id}`);
    if (!btn) return;
    if (id === activeNav) {
      btn.className = 'px-5 py-1.5 rounded-full text-xs font-semibold transition bg-[#330E11] text-[#FF4D52] border border-[#E50914]/25';
    } else {
      btn.className = 'px-5 py-1.5 rounded-full text-xs font-medium transition text-[#A3A3A3] hover:text-white';
    }
  });

  // 2. Mobile Floating Bottom Navbar (3 Menus: Beranda, Explore, Simpan — all active in #E50914)
  const mBeranda = document.getElementById('mnav-beranda');
  const mExplore = document.getElementById('mnav-explore');
  const mSimpan = document.getElementById('mnav-simpan');

  if (mBeranda) mBeranda.className = `mobile-nav-item ${activeNav === 'beranda' ? 'active-mobile-nav' : ''}`;
  if (mExplore) mExplore.className = `mobile-nav-item ${activeNav === 'explore' ? 'active-mobile-nav' : ''}`;
  if (mSimpan) mSimpan.className = `mobile-nav-item ${activeNav === 'simpan' ? 'active-mobile-nav' : ''}`;
}

function updateGenrePillsUI() {
  const pills = document.querySelectorAll('.genre-pill');
  pills.forEach(pill => {
    const g = pill.getAttribute('data-genre');
    if (g === currentGenreTab) {
      pill.className = 'genre-pill px-5 py-1.5 rounded-full text-xs font-bold transition bg-[#E50914] text-white shadow-md shadow-[#E50914]/20';
    } else {
      pill.className = 'genre-pill px-5 py-1.5 rounded-full text-xs font-medium transition bg-[#121212] text-[#A3A3A3] hover:text-white border border-white/10';
    }
  });
}

function triggerFadeUpAnimation(el) {
  if (!el) return;
  el.classList.remove('animate-fade-up');
  void el.offsetWidth;
  el.classList.add('animate-fade-up');
}

function renderHomeSemua() {
  // 1. Lanjutkan Menonton (Kotak bersih tanpa progress bar, dengan Staggered Entrance)
  const continueGrid = document.getElementById('continue-watching-grid');
  continueGrid.innerHTML = continueWatchingData.map((item, idx) => `
    <div onclick="openWatchDetail('${item.id}')" class="cursor-pointer group min-w-0 stagger-item stagger-${(idx % 10) + 1}">
      <div class="${item.colorClass} card-border rounded-[14px] w-full poster-card relative overflow-hidden continue-watching-thumb"></div>
      <h3 class="text-xs font-bold text-white mt-2.5 truncate group-hover:text-[#FF5A5F] transition">${item.title}</h3>
      <p class="text-[11px] text-[#8E8E8E] mt-0.5 truncate">${item.subtitle}</p>
    </div>
  `).join('');

  // 2. Dipilih Khusus Untukmu (4 Kartu di Desktop, 2x2 di Mobile, dengan Staggered Entrance)
  const chosenGrid = document.getElementById('chosen-for-you-grid');
  chosenGrid.innerHTML = chosenForYouHome.map((item, idx) => `
    <div onclick="openWatchDetail('${item.id}')" class="${item.colorClass} card-border rounded-[14px] p-3.5 cursor-pointer poster-card relative overflow-hidden flex items-start justify-start chosen-card-box stagger-item stagger-${(idx % 10) + 4}">
      <span class="bg-[#180C0D]/90 border border-white/10 text-[#FF7A7E] text-[10px] font-bold px-3 py-1 rounded-full">
        ${item.match}
      </span>
    </div>
  `).join('');

  updateHeroSaveButtonUI();
}

function renderGenreTabContent(genre) {
  const titleEl = document.getElementById('genre-section-title');
  const gridEl = document.getElementById('genre-movies-grid');
  titleEl.textContent = `Dipilih Khusus Untukmu - ${genre}`;

  const list = genreCatalog[genre] || [];
  gridEl.innerHTML = list.map((movie, idx) => {
    const colorClass = cardColorClasses[idx % 5];
    let displayTitleHtml = movie.title;
    if (movie.italicPart) {
      displayTitleHtml = `Talk to Me (2024 - <span class="italic font-normal">Peluncuran/Ekspansi Global)</span>`;
    }
    const posterImgHtml = movie.image
      ? `<img src="${movie.image}" alt="${movie.title}" class="poster-card-img" />`
      : '';
    return `
      <div onclick="openWatchDetail('${movie.id}')" class="cursor-pointer group min-w-0 stagger-item stagger-${(idx % 10) + 1}">
        <div class="${colorClass} card-border rounded-[14px] p-3.5 poster-card relative overflow-hidden flex items-start genre-poster-box">
          ${posterImgHtml}
          <span class="poster-match-badge bg-[#180C0D]/90 border border-white/10 text-[#FF7A7E] text-[10px] font-bold px-3 py-1 rounded-full">
            ${movie.match}
          </span>
        </div>
        <h3 class="text-xs font-bold text-white mt-2.5 truncate group-hover:text-[#FF5A5F] transition" title="${movie.title}">
          ${displayTitleHtml}
        </h3>
        <p class="text-[11px] text-[#8E8E8E] mt-0.5">
          ★ ${movie.rating} &nbsp;•&nbsp; ${movie.duration}
        </p>
      </div>
    `;
  }).join('');
}

function renderExploreList(query = '') {
  const listEl = document.getElementById('explore-popular-list');
  const headingEl = document.getElementById('explore-list-heading');
  const q = query.trim().toLowerCase();

  let items = popularWeeklyData;

  if (q.length > 0) {
    headingEl.textContent = `Hasil Pencarian untuk "${query.trim()}"`;
    const searchable = [...popularWeeklyData];
    Object.keys(genreCatalog).forEach(g => {
      genreCatalog[g].forEach((m, idx) => {
        if (!searchable.some(existing => existing.title.toLowerCase() === m.title.toLowerCase())) {
          searchable.push({
            id: m.id,
            rank: `#${searchable.length + 1}`,
            title: m.title.toUpperCase(),
            meta: `${m.genre} • ${m.duration} • ★ ${m.rating}`,
            genre: m.genre,
            colorClass: cardColorClasses[idx % 5]
          });
        }
      });
    });

    items = searchable.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.meta.toLowerCase().includes(q) ||
      (item.genre && item.genre.toLowerCase().includes(q))
    );
  } else {
    headingEl.textContent = 'Populer Minggu Ini';
  }

  if (items.length === 0) {
    listEl.innerHTML = `
      <div class="bg-[#121212] card-border rounded-2xl p-8 text-center text-xs text-[#8E8E8E] animate-fade-up">
        Tidak ditemukan film yang cocok dengan pencarian "<span class="text-white font-semibold">${query}</span>".
      </div>
    `;
    return;
  }

  listEl.innerHTML = items.map((item, idx) => `
    <div onclick="openWatchDetail('${item.id}')" class="popular-item-card bg-[#121212] hover:bg-[#171717] card-border rounded-2xl p-4 flex items-center justify-between cursor-pointer transition group stagger-item stagger-${(idx % 10) + 1}">
      <div class="flex items-center gap-4 min-w-0">
        <div class="w-16 h-16 rounded-xl ${item.colorClass} flex-shrink-0"></div>
        <div class="min-w-0">
          <span class="text-[11px] font-bold text-[#E50914] block">${item.rank || '#' + (idx + 1)}</span>
          <h3 class="text-sm font-extrabold text-white uppercase tracking-tight mt-0.5 truncate group-hover:text-[#FF5A5F] transition">${item.title}</h3>
          <p class="text-xs text-[#8E8E8E] mt-0.5 truncate">${item.meta}</p>
        </div>
      </div>
      <button onclick="event.stopPropagation(); openWatchDetail('${item.id}')" class="btn-interactive w-9 h-9 rounded-full bg-[#E50914] group-hover:bg-[#f6121d] text-white text-xs font-bold flex items-center justify-center transition shadow-md shadow-[#E50914]/25 flex-shrink-0 ml-3">
        ▶
      </button>
    </div>
  `).join('');
}

function renderSimpanView() {
  const topCountEl = document.getElementById('simpan-top-count');
  const redBarEl = document.getElementById('simpan-red-bar');
  const gridEl = document.getElementById('simpan-cards-grid');

  const count = savedMoviesList.length;
  topCountEl.textContent = `${count} Film`;
  redBarEl.textContent = `Simpan(${count})`;

  if (count === 0) {
    gridEl.innerHTML = `
      <div class="col-span-full bg-[#121212] card-border rounded-2xl p-12 text-center animate-fade-up">
        <p class="text-sm font-bold text-white">Belum ada film yang disimpan</p>
        <p class="text-xs text-[#8E8E8E] mt-1 mb-5">Tambahkan film favoritmu dari halaman Beranda atau Explore.</p>
        <button onclick="navigateTo('beranda')" class="btn-interactive bg-[#E50914] hover:bg-[#f6121d] text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition">
          Jelajahi Film
        </button>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = savedMoviesList.map((item, idx) => `
    <div class="simpan-item-card bg-[#121212] card-border rounded-2xl p-5 flex items-center gap-5 stagger-item stagger-${(idx % 10) + 1}">
      <div onclick="openWatchDetail('${item.id}')" class="w-20 h-28 rounded-xl ${item.colorClass} flex-shrink-0 cursor-pointer hover:opacity-90 transition"></div>
      <div class="flex-1 min-w-0">
        <h3 onclick="openWatchDetail('${item.id}')" class="text-base font-extrabold text-white uppercase truncate cursor-pointer hover:text-[#FF5A5F] transition">
          ${item.title}
        </h3>
        <p class="text-xs text-[#8E8E8E] mt-1">${item.meta}</p>
        <p class="text-[11px] font-semibold text-[#E05257] mt-1.5">${item.status}</p>

        <div class="flex items-center gap-2.5 mt-3.5">
          <button onclick="openWatchDetail('${item.id}')" class="btn-interactive bg-[#E50914] hover:bg-[#f6121d] text-white text-xs font-bold px-7 py-2 rounded-lg transition">
            Tonton
          </button>
          <button onclick="removeSavedFilm('${item.id}')" class="btn-interactive bg-[#222222] hover:bg-[#2E2E2E] border border-white/10 text-[#D4D4D4] hover:text-white text-xs font-semibold px-5 py-2 rounded-lg transition">
            Hapus
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ==========================================
// NAVIGATION & INTERACTIONS
// ==========================================

function navigateTo(viewName, focusSearch = false) {
  if (currentView !== 'watch') {
    previousView = currentView;
  }
  currentView = viewName;
  document.body.setAttribute('data-view', viewName);

  const viewBeranda = document.getElementById('view-beranda');
  const viewWatch = document.getElementById('view-watch');
  const viewExplore = document.getElementById('view-explore');
  const viewSimpan = document.getElementById('view-simpan');

  viewBeranda.classList.toggle('hidden', viewName !== 'beranda');
  viewWatch.classList.toggle('hidden', viewName !== 'watch');
  viewExplore.classList.toggle('hidden', viewName !== 'explore');
  viewSimpan.classList.toggle('hidden', viewName !== 'simpan');

  updateNavbarActiveState();

  if (viewName === 'beranda') {
    renderHomeSemua();
    triggerFadeUpAnimation(viewBeranda);
  } else if (viewName === 'explore') {
    const searchInput = document.getElementById('explore-search-input');
    renderExploreList(searchInput ? searchInput.value : '');
    // Stagger "Jelajahi Genre" cards on Explore view entrance
    document.querySelectorAll('.explore-genre-card').forEach((card, idx) => {
      card.classList.remove('stagger-item', `stagger-${idx + 1}`);
      void card.offsetWidth;
      card.classList.add('stagger-item', `stagger-${idx + 1}`);
    });
    triggerFadeUpAnimation(viewExplore);
    if (focusSearch && searchInput) {
      setTimeout(() => searchInput.focus(), 50);
    }
  } else if (viewName === 'simpan') {
    renderSimpanView();
    triggerFadeUpAnimation(viewSimpan);
  } else if (viewName === 'watch') {
    triggerFadeUpAnimation(viewWatch);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectGenreTab(genre) {
  currentGenreTab = genre;
  updateGenrePillsUI();

  const semuaEl = document.getElementById('beranda-semua-content');
  const genreEl = document.getElementById('beranda-genre-content');

  if (genre === 'Semua') {
    semuaEl.classList.remove('hidden');
    genreEl.classList.add('hidden');
    renderHomeSemua();
    triggerFadeUpAnimation(semuaEl);
  } else {
    semuaEl.classList.add('hidden');
    genreEl.classList.remove('hidden');
    renderGenreTabContent(genre);
    triggerFadeUpAnimation(genreEl);
  }
}

function jumpToGenreFromExplore(genre) {
  navigateTo('beranda');
  selectGenreTab(genre);
}

function handleExploreSearch(value) {
  renderExploreList(value);
}

// Watch & Detail Logic
function openWatchDetail(movieId) {
  if (currentView !== 'watch') {
    previousView = currentView;
  }
  currentWatchMovieId = movieId;
  const movie = findMovieById(movieId);

  document.getElementById('watch-title').textContent = movie.title;
  document.getElementById('watch-badge').textContent = movie.badge || '4K HDR';
  document.getElementById('watch-meta').innerHTML = `${movie.year} &nbsp;•&nbsp; ${movie.genre} &nbsp;•&nbsp; ${movie.duration} &nbsp;•&nbsp; 16+`;
  document.getElementById('watch-synopsis').textContent = movie.synopsis;

  isVideoPlaying = false;
  document.getElementById('player-play-icon').textContent = '▶';

  closeWriteReviewForm();
  renderMovieReviews(movieId, movie);
  updateWatchSaveButtonUI();

  // Update Share Modal info
  document.getElementById('share-modal-title').textContent = movie.title;
  document.getElementById('share-modal-meta').innerHTML = `${movie.year} &nbsp;•&nbsp; ${movie.genre.split(',')[0]} &nbsp;•&nbsp; ★ ${movie.rating}`;
  const slug = movie.id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  document.getElementById('share-url-input').value = `https://streamvibe.id/watch/${slug}`;

  navigateTo('watch');
}

function goBackFromWatch() {
  navigateTo(previousView || 'beranda');
}

function isFilmSaved(movieId) {
  return savedMoviesList.some(item => item.id === movieId);
}

function selectHeroSlide(index) {
  const slide = heroSlidesData[index];
  if (!slide) return;

  currentHeroSlideIndex = index;
  currentHeroMovieId = slide.id;

  const backdropImg = document.getElementById('hero-backdrop-img');
  const badgePill = document.getElementById('hero-badge-pill');
  const taglineEl = document.getElementById('hero-tagline');
  const titleLogo = document.getElementById('hero-title-logo');
  const titleText = document.getElementById('hero-title-text');
  const metaRow = document.getElementById('hero-meta-row');
  const synopsisEl = document.getElementById('hero-synopsis');

  if (backdropImg) {
    backdropImg.src = slide.backdrop;
    backdropImg.alt = `${slide.titleText} Backdrop`;
  }
  if (badgePill) badgePill.textContent = slide.badge;
  if (taglineEl) taglineEl.textContent = slide.tagline;

  if (titleLogo && titleText) {
    if (slide.titleLogo) {
      titleLogo.src = slide.titleLogo;
      titleLogo.classList.remove('hidden');
      titleText.classList.add('hidden');
    } else {
      titleLogo.classList.add('hidden');
      titleText.textContent = slide.titleText;
      titleText.classList.remove('hidden');
    }
  }

  if (metaRow) {
    metaRow.innerHTML = `
      <span class="inline-flex items-center gap-1 text-[#FACC15] font-bold">★ ${slide.rating}</span>
      <span class="text-white/40">•</span>
      <span>${slide.year}</span>
      <span class="text-white/40">•</span>
      <span>${slide.duration}</span>
      <span class="text-white/40">•</span>
      <span>${slide.genreLabel}</span>
    `;
  }

  if (synopsisEl) {
    synopsisEl.textContent = slide.synopsis;
  }

  // Update active indicator dot
  document.querySelectorAll('.hero-indicator-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === index);
  });

  updateHeroSaveButtonUI();
}

function updateHeroSaveButtonUI() {
  const btn = document.getElementById('hero-save-btn');
  if (!btn) return;
  if (isFilmSaved(currentHeroMovieId)) {
    btn.textContent = '✓';
    btn.classList.add('border-[#E50914]/50', 'text-[#FF6B6E]');
  } else {
    btn.textContent = '+';
    btn.classList.remove('border-[#E50914]/50', 'text-[#FF6B6E]');
  }
}

function updateWatchSaveButtonUI() {
  const btn = document.getElementById('watch-save-btn');
  if (!btn) return;
  if (isFilmSaved(currentWatchMovieId)) {
    btn.textContent = '✓ Tersimpan';
    btn.className = 'w-36 py-2.5 rounded-xl bg-[#1F1213] hover:bg-[#291618] border border-[#E50914]/40 text-white text-xs font-semibold transition watch-action-btn';
  } else {
    btn.textContent = 'Simpan';
    btn.className = 'w-36 py-2.5 rounded-xl bg-[#131313] hover:bg-[#1C1C1C] border border-white/10 text-white text-xs font-semibold transition watch-action-btn';
  }
}

function toggleSaveFilm(movieId) {
  const existingIdx = savedMoviesList.findIndex(item => item.id === movieId);
  if (existingIdx !== -1) {
    savedMoviesList.splice(existingIdx, 1);
  } else {
    const movie = findMovieById(movieId);
    savedMoviesList.unshift({
      id: movie.id,
      title: movie.title,
      meta: `${movie.genre.split(',')[0]} • ${movie.duration} • ★ ${movie.rating}`,
      status: 'Tersimpan',
      colorClass: movie.colorClass || 'thumb-red-bright',
      year: movie.year,
      genre: movie.genre,
      duration: movie.duration,
      rating: movie.rating
    });
  }
  updateHeroSaveButtonUI();
  updateWatchSaveButtonUI();
  if (currentView === 'simpan') {
    renderSimpanView();
  }
}

function toggleSaveCurrentWatchFilm() {
  toggleSaveFilm(currentWatchMovieId);
}

function removeSavedFilm(movieId) {
  savedMoviesList = savedMoviesList.filter(item => item.id !== movieId);
  renderSimpanView();
  updateHeroSaveButtonUI();
  updateWatchSaveButtonUI();
}

// ==========================================
// USER REVIEWS SYSTEM (Empty by Default + Automatic Rating Calculation)
// ==========================================
const REVIEWS_STORAGE_KEY = 'streamvibe_movie_reviews_v2';
let selectedReviewScore = 10.0;
let selectedReviewStars = 5;

function loadReviewsStore() {
  try {
    // Bersihkan data dummy lama jika masih tersimpan di browser
    localStorage.removeItem('streamvibe_movie_reviews_v1');
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    // Fallback in-memory if storage blocked
  }
  return {};
}

function saveReviewsStore(store) {
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(store));
  } catch (e) {
    // Ignore storage quota errors
  }
}

let movieReviewsStore = loadReviewsStore();

function getReviewsForMovie(movieId) {
  if (!Array.isArray(movieReviewsStore[movieId])) {
    movieReviewsStore[movieId] = [];
  }
  return movieReviewsStore[movieId];
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderMovieReviews(movieId, movieObj) {
  const movie = movieObj || findMovieById(movieId);
  const reviews = getReviewsForMovie(movieId);
  const listEl = document.getElementById('watch-reviews-list');
  if (!listEl) return;

  const scoreEl = document.getElementById('watch-rating-score');
  const countEl = document.getElementById('watch-review-count');
  const starsEl = document.getElementById('watch-rating-stars');

  const total = reviews.length;
  let avgScore = 0;

  if (total > 0) {
    const sumReviews = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    avgScore = +(sumReviews / total).toFixed(1);
  }

  if (scoreEl) scoreEl.textContent = avgScore.toFixed(1);
  if (countEl) countEl.textContent = `${total} ulasan`;

  if (starsEl) {
    const fullStars = total === 0 ? 0 : Math.max(1, Math.min(5, Math.round(avgScore / 2)));
    starsEl.textContent = '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
  }

  // Hitung distribusi bar bintang (5★ s/d 1★) secara otomatis murni dari ulasan manual
  const bucketCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(r => {
    const starBucket = r.stars
      ? Math.max(1, Math.min(5, Number(r.stars)))
      : Math.max(1, Math.min(5, Math.round(Number(r.rating || 0) / 2)));
    bucketCounts[starBucket] += 1;
  });

  [5, 4, 3, 2, 1].forEach(star => {
    const barEl = document.getElementById(`rating-bar-${star}`);
    if (barEl) {
      const pct = total === 0 ? 0 : Math.round((bucketCounts[star] / total) * 100);
      barEl.style.width = `${pct}%`;
    }
  });

  // Sinkronkan rating di modal Bagikan jika film sudah memiliki ulasan
  const shareMetaEl = document.getElementById('share-modal-meta');
  if (shareMetaEl && movie) {
    const ratingText = total > 0 ? avgScore.toFixed(1) : '0.0';
    shareMetaEl.innerHTML = `${movie.year} &nbsp;•&nbsp; ${movie.genre.split(',')[0]} &nbsp;•&nbsp; ★ ${ratingText}`;
  }

  if (total === 0) {
    listEl.innerHTML = `
      <div class="bg-[#121212] card-border rounded-xl p-6 text-center">
        <p class="text-xs font-semibold text-white/85">Belum ada ulasan pengguna</p>
        <p class="text-[11px] text-[#7A7A7A] mt-1">Klik tombol <span class="text-[#FF7A7E] font-semibold">+ Tulis Ulasan</span> di atas untuk memberikan rating dan ulasan pertama.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = reviews.map((rev, idx) => {
    return `
      <div class="review-card-item bg-[#121212] card-border rounded-xl p-3.5 stagger-item stagger-${(idx % 10) + 1}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-6 h-6 rounded-full bg-[#E50914] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 uppercase">
              ${escapeHtmlText(rev.initial || rev.name.charAt(0))}
            </div>
            <span class="text-xs font-bold text-white truncate">${escapeHtmlText(rev.name)}</span>
            <span class="text-[10px] text-[#6E6E6E] hidden sm:inline">• ${escapeHtmlText(rev.date || 'Baru saja')}</span>
          </div>
          <span class="text-xs font-bold text-[#FACC15] flex-shrink-0">★ ${Number(rev.rating).toFixed(1)}</span>
        </div>

        <p class="text-xs text-[#A3A3A3] mt-2 leading-relaxed break-words">
          ${escapeHtmlText(rev.comment)}
        </p>

        <div class="flex items-center justify-between mt-2.5 pt-2 border-t border-white/[0.05]">
          <span class="text-[10px] text-[#6E6E6E] sm:hidden">${escapeHtmlText(rev.date || 'Baru saja')}</span>
          <div class="flex items-center gap-2 ml-auto">
            <button onclick="toggleLikeReview('${rev.id}')" class="review-like-btn ${rev.liked ? 'liked' : 'text-[#8E8E8E] bg-white/[0.03] border-white/10'} border rounded-full px-2.5 py-0.5 text-[10px] font-semibold inline-flex items-center gap-1 hover:text-white">
              <span>♥</span>
              <span>Membantu (${rev.likes || 0})</span>
            </button>
            <button onclick="deleteUserReview('${rev.id}')" title="Hapus ulasan" class="text-[11px] text-[#7A7A7A] hover:text-[#FF6B6E] transition ml-2">Hapus</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function handleWriteReviewClick() {
  const formEl = document.getElementById('write-review-form');
  const toggleBtn = document.getElementById('toggle-review-form-btn');
  if (!formEl) return;

  const isHidden = formEl.classList.contains('hidden');
  if (isHidden) {
    formEl.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = '✕ Tutup Form';
    selectReviewStar(5);
    setTimeout(() => {
      const nameInput = document.getElementById('review-name-input');
      if (nameInput) nameInput.focus();
    }, 60);
  } else {
    closeWriteReviewForm();
  }
}

function closeWriteReviewForm() {
  const formEl = document.getElementById('write-review-form');
  const toggleBtn = document.getElementById('toggle-review-form-btn');
  const feedbackEl = document.getElementById('review-form-feedback');
  if (formEl) formEl.classList.add('hidden');
  if (toggleBtn) toggleBtn.textContent = '+ Tulis Ulasan';
  if (feedbackEl) feedbackEl.classList.add('hidden');
}

function selectReviewStar(starCount) {
  const clampedStars = Math.max(1, Math.min(5, Number(starCount) || 5));
  selectedReviewStars = clampedStars;
  // Konversi otomatis pilihan 1-5 bintang menjadi skor skala 10 (2.0, 4.0, 6.0, 8.0, 10.0)
  selectedReviewScore = +(clampedStars * 2).toFixed(1);

  const labelEl = document.getElementById('selected-rating-label');
  if (labelEl) {
    labelEl.textContent = `★ ${selectedReviewScore.toFixed(1)}`;
  }

  document.querySelectorAll('#review-star-picker .review-star-btn').forEach(btn => {
    const s = Number(btn.getAttribute('data-star'));
    btn.classList.toggle('active', s <= clampedStars);
  });
}

function submitUserReview(event) {
  event.preventDefault();
  const nameInput = document.getElementById('review-name-input');
  const commentInput = document.getElementById('review-comment-input');

  const name = (nameInput?.value || '').trim();
  const comment = (commentInput?.value || '').trim();

  if (!name || !comment) return;

  const movie = findMovieById(currentWatchMovieId);
  const reviews = getReviewsForMovie(currentWatchMovieId);

  const newReview = {
    id: `user-rev-${Date.now()}`,
    name,
    initial: name.charAt(0).toUpperCase(),
    stars: selectedReviewStars,
    rating: selectedReviewScore,
    comment,
    date: 'Baru saja',
    likes: 0,
    liked: false,
    isUser: true
  };

  reviews.unshift(newReview);
  saveReviewsStore(movieReviewsStore);

  if (commentInput) commentInput.value = '';
  renderMovieReviews(currentWatchMovieId, movie);
  closeWriteReviewForm();
}

function toggleLikeReview(reviewId) {
  const movie = findMovieById(currentWatchMovieId);
  const reviews = getReviewsForMovie(currentWatchMovieId);
  const target = reviews.find(r => r.id === reviewId);
  if (!target) return;

  target.liked = !target.liked;
  target.likes = Math.max(0, (target.likes || 0) + (target.liked ? 1 : -1));
  saveReviewsStore(movieReviewsStore);
  renderMovieReviews(currentWatchMovieId, movie);
}

function deleteUserReview(reviewId) {
  const movie = findMovieById(currentWatchMovieId);
  const reviews = getReviewsForMovie(currentWatchMovieId);
  movieReviewsStore[currentWatchMovieId] = reviews.filter(r => r.id !== reviewId);
  saveReviewsStore(movieReviewsStore);
  renderMovieReviews(currentWatchMovieId, movie);
}

// Video Player Interactive Controls
function toggleVideoPlay() {
  isVideoPlaying = !isVideoPlaying;
  const iconEl = document.getElementById('player-play-icon');
  iconEl.textContent = isVideoPlaying ? '||' : '▶';
}

function seekVideo(event) {
  const bar = event.currentTarget;
  const rect = bar.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const pct = Math.max(5, Math.min(98, Math.round((clickX / rect.width) * 100)));
  document.getElementById('player-progress-bar').style.width = `${pct}%`;

  const totalMinutes = 134; // 2j 14m
  const currentMin = Math.floor((pct / 100) * totalMinutes);
  const hrs = Math.floor(currentMin / 60);
  const mins = String(currentMin % 60).padStart(2, '0');
  const timeStr = hrs > 0 ? `${hrs}:${mins}:15` : `${mins}:45`;
  document.getElementById('player-time-label').textContent = `${timeStr} / 2:14:00`;
}

function toggleSubtitles() {
  const btn = document.getElementById('cc-toggle-btn');
  btn.classList.toggle('bg-[#E50914]');
  btn.classList.toggle('bg-[#120A0B]/75');
}

function toggleFullscreenPlayer() {
  const playerBox = document.querySelector('#view-watch .player-gradient');
  if (!document.fullscreenElement && playerBox.requestFullscreen) {
    playerBox.requestFullscreen().catch(() => {});
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

// Modal Bagikan Film Logic
function openShareModal() {
  const modal = document.getElementById('share-modal-backdrop');
  const feedback = document.getElementById('copy-feedback-label');
  feedback.classList.add('hidden');
  modal.classList.remove('hidden', 'modal-open');
  void modal.offsetWidth;
  modal.classList.add('flex', 'modal-open');
}

function closeShareModal() {
  const modal = document.getElementById('share-modal-backdrop');
  modal.classList.remove('flex', 'modal-open');
  modal.classList.add('hidden');
}

function closeShareModalOnBackdrop(event) {
  if (event.target.id === 'share-modal-backdrop') {
    closeShareModal();
  }
}

function copyShareLink() {
  const input = document.getElementById('share-url-input');
  const feedback = document.getElementById('copy-feedback-label');
  const btn = document.getElementById('copy-link-btn');

  input.select();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(input.value).catch(() => {});
  } else {
    document.execCommand('copy');
  }

  feedback.classList.remove('hidden');
  btn.textContent = 'Tersalin';
  setTimeout(() => {
    btn.textContent = 'Salin';
  }, 1800);
}

// Daftar 10 Bahasa Sapaan Pembuka Preloader (Bahasa Indonesia di urutan ke-10 / terakhir)
const preloaderGreetings = [
  'Welcome',        // 1. English
  'ようこそ',       // 2. Japanese
  '환영합니다',     // 3. Korean
  'Bienvenido',     // 4. Spanish
  'Bienvenue',      // 5. French
  'Willkommen',     // 6. German
  'Benvenuti',      // 7. Italian
  'مرحباً',         // 8. Arabic
  '欢迎',           // 9. Chinese
  'Selamat Datang'  // 10. Indonesia (Posisi terakhir)
];

const LANG_INTERVAL_MS = 155;
const FINAL_HOLD_MS = 280;

// Initialize SPA on DOMContentLoaded & 10-Language Cinematic Curtain Preloader
document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    document.body.style.overflow = 'hidden';
  }

  updateNavbarActiveState();
  updateGenrePillsUI();
  renderHomeSemua();
  renderExploreList();
  renderSimpanView();
});

window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const langTextEl = document.getElementById('preloader-lang-text');
  if (!preloader) return;

  let currentLangIdx = 0;

  if (langTextEl) {
    langTextEl.textContent = preloaderGreetings[0];
  }

  const langTimer = setInterval(() => {
    currentLangIdx += 1;

    if (currentLangIdx < preloaderGreetings.length) {
      if (langTextEl) {
        langTextEl.textContent = preloaderGreetings[currentLangIdx];
        langTextEl.style.animation = 'none';
        void langTextEl.offsetWidth;
        langTextEl.style.animation = '';

        if (currentLangIdx === preloaderGreetings.length - 1) {
          langTextEl.classList.add('is-final-lang');
        }
      }
    }

    // Setelah bahasa ke-10 ("Selamat Datang") tampil, tahan sebesar FINAL_HOLD_MS lalu buka tirai
    if (currentLangIdx >= preloaderGreetings.length - 1) {
      clearInterval(langTimer);

      setTimeout(() => {
        preloader.classList.add('is-done');
        triggerFadeUpAnimation(document.getElementById('view-beranda'));

        setTimeout(() => {
          preloader.style.pointerEvents = 'none';
          preloader.style.visibility = 'hidden';
          document.body.style.overflow = '';
        }, 800);
      }, FINAL_HOLD_MS);
    }
  }, LANG_INTERVAL_MS);
});
