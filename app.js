
const $ = s => document.querySelector(s);
const D = window.PDL_DATA || {};

let favorites = JSON.parse(localStorage.getItem('pdl-favorites') || '[]');
let favOnly = false;
let lang = 'ne';
let deferredPrompt = null;

const t = {
  ne: {
    tag: 'विश्व बजार मूल्य जानकारी',
    welcome: 'बजार मूल्य, एउटै ठाउँमा।',
    intro: 'आधिकारिक स्रोतबाट प्रकाशित मूल्य खोज्नुहोस् र तुलना गर्नुहोस्।',
    search: 'वस्तुको नाम खोज्नुहोस्…',
    title: 'आजको बजार मूल्य',
    fav: 'मनपर्ने',
    unavailable: 'हाल डेटा प्राप्त छैन',
    none: 'कुनै वस्तु भेटिएन।',
    refresh: 'डेटा जाँच्नुहोस्',
    note: 'आधिकारिक स्रोतबाट प्रमाणित मूल्य उपलब्ध भएपछि यहाँ देखाइनेछ।'
  },
  en: {
    tag: 'Global market price information',
    welcome: 'Market prices, in one place.',
    intro: 'Find and compare prices published by official sources.',
    search: 'Search products…',
    title: 'Today’s market prices',
    fav: 'Favorites',
    unavailable: 'No data available at this time',
    none: 'No products found.',
    refresh: 'Check source',
    note: 'Verified prices will appear here when official data is available.'
  }
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

function toast(s) {
  $('#toast').textContent = s;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2200);
}

function render() {
  const q = $('#search').value.trim().toLocaleLowerCase();
  const cat = $('#category').value;
  const items = Array.isArray(D.items) ? D.items : [];

  // अपुष्ट मूल्य कहिल्यै प्रदर्शन नगर्ने
  const rows = items.filter(x =>
    (cat === 'all' || x[2] === cat) &&
    (!favOnly || favorites.includes(x[0])) &&
    (
      String(x[0]).toLocaleLowerCase().includes(q) ||
      String(x[1]).toLowerCase().includes(q)
    )
  );

  if (rows.length === 0) {
    $('#productGrid').innerHTML = `
      <div class="empty">
        <div class="emoji">🌐</div>
        <h3>${esc(t[lang].unavailable)}</h3>
        <p>${esc(t[lang].note)}</p>
      </div>`;
  } else {
    $('#productGrid').innerHTML = rows.map(x => `
      <article class="item">
        <button class="heart" disabled aria-label="Favorite">♡</button>
        <div class="emoji">📦</div>
        <h3>${esc(lang === 'ne' ? x[0] : x[1])}</h3>
        <p>${esc(lang === 'ne' ? x[2] : x[3])}</p>
        <div class="price">${esc(t[lang].unavailable)}</div>
        <div class="price-status">${esc(t[lang].note)}</div>
      </article>
    `).join('');
  }

  $('#itemCount').textContent = items.length;
}

function applyLang() {
  const w = t[lang];

  $('#tagline').textContent = w.tag;
  $('#welcome').textContent = w.welcome;
  $('#intro').textContent = w.intro;
  $('#search').placeholder = w.search;
  $('#productsTitle').textContent = favOnly ? w.fav : w.title;
  $('#favLabel').textContent = w.fav;
  $('#refresh span').textContent = w.refresh;
  $('#snapshotNote').textContent = w.note;

  render();
}

function showCompare() {
  $('#compareSection').classList.remove('hidden');
  $('#productGrid').classList.add('hidden');
  $('#productsTitle').textContent = 'बजार तुलना';

  const markets = Array.isArray(D.tomatoMarkets)
    ? D.tomatoMarkets
    : [];

  $('#marketBars').innerHTML = `
    <div class="empty">
      <h3>${esc(t[lang].unavailable)}</h3>
      <p>प्रमाणित बजार मूल्य प्राप्त भएपछि तुलना उपलब्ध हुनेछ।</p>
    </div>`;
}

function home() {
  favOnly = false;
  $('#compareSection').classList.add('hidden');
  $('#productGrid').classList.remove('hidden');
  $('#productsTitle').textContent = t[lang].title;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function homeKeep() {
  $('#compareSection').classList.add('hidden');
  $('#productGrid').classList.remove('hidden');
}

$('#search').addEventListener('input', () => {
  homeKeep();
  render();
});

$('#category').onchange = render;

$('#clearSearch').onclick = () => {
  $('#search').value = '';
  render();
};

$('#language').onchange = e => {
  lang = e.target.value;
  applyLang();
};

$('#favToggle').onclick = () => {
  favOnly = !favOnly;
  $('#productsTitle').textContent = favOnly
    ? t[lang].fav
    : t[lang].title;
  render();
};

$('#refresh').onclick = () => {
  toast(t[lang].refresh);
  window.open(
    D.source || 'https://ampis.gov.np/',
    '_blank',
    'noopener'
  );
};

document.querySelectorAll('.bottom button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('.bottom button')
      .forEach(x => x.classList.remove('active'));

    b.classList.add('active');

    if (b.dataset.tab === 'home') {
      home();
    } else if (b.dataset.tab === 'favorites') {
      favOnly = true;
      homeKeep();
      $('#productsTitle').textContent = t[lang].fav;
      render();
    } else if (b.dataset.tab === 'compare') {
      showCompare();
    } else {
      document.querySelector('.source-card')
        .scrollIntoView({ behavior: 'smooth' });
    }
  };
});

$('#exportCsv').onclick = () => {
  const lines = [
    ['Product', 'English', 'Category', 'Unit', 'Price', 'Status'],
    ['No verified price data available', '', '', '', '', 'Unavailable']
  ];

  const csv = '\ufeff' + lines
    .map(r => r.map(v =>
      '"' + String(v).replaceAll('"', '""') + '"'
    ).join(','))
    .join('\n');

  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([csv], { type: 'text/csv;charset=utf-8' })
  );
  a.download = 'pdl-market-360.csv';
  a.click();
  URL.revokeObjectURL(a.href);
};

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  $('#installBtn').classList.remove('hidden');
});

$('#installBtn').onclick = async () => {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  $('#installBtn').classList.add('hidden');
};

applyLang();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(() => {});
  });
}
