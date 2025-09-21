/*******************************
 *  OMDb API Key
 *******************************/
const OMDB_API_KEY = '67f1e447';

// DOM references
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const grid = document.getElementById('grid');
const message = document.getElementById('message');
const savedList = document.getElementById('savedList');
const homeTitle = document.getElementById('homeTitle');

const modal = document.getElementById('modal');
const mdPoster = document.getElementById('mdPoster');
const mdTitle = document.getElementById('mdTitle');
const mdInfo = document.getElementById('mdInfo');
const mdOverview = document.getElementById('mdOverview');

const mdDirector = document.getElementById('mdDirector');
const mdActors = document.getElementById('mdActors');
const mdGenre = document.getElementById('mdGenre');
const mdRating = document.getElementById('mdRating');
const mdBoxOffice = document.getElementById('mdBoxOffice');
const mdAwards = document.getElementById('mdAwards');

const reviewsList = document.getElementById('reviewsList');
const avgRating = document.getElementById('avgRating');
const starInput = document.getElementById('starInput');
const reviewerName = document.getElementById('reviewerName');
const reviewText = document.getElementById('reviewText');
const saveReview = document.getElementById('saveReview');
const closeModal = document.getElementById('closeModal');

const tabRecent = document.getElementById('tabRecent');
const tabTelugu = document.getElementById('tabTelugu');

let activeMovie = null;
let selectedStars = 0;

/* Curated movie lists */
const RECENT_MOVIES = [
  "Kishkindhapuri",
  "Madharaasi",
  "Kannappa",
  "Paradha",
  "War 2",
  "Mahavatar Narsimha"
];

const TELUGU_MOVIES = [
  "Devara Part 1",
  "Pushpa 2: The Rule",
  "Kalki 2898 AD",
  "Salaar: Part 1 – Ceasefire",
  "RRR",
  "Sarkaru Vaari Paata",
  "Radhe Shyam",
  "Bharat Ane Nenu",
  "Arjun"
];

// Utility
function showMessage(txt, timeout = 3500) {
  message.textContent = txt;
  if (timeout) setTimeout(() => { if (message.textContent === txt) message.textContent = '' }, timeout);
}

function escapeHtml(s) { return String(s).replaceAll('<', '&lt;').replaceAll('>', '&gt;'); }

// OMDb API calls
async function searchMovies(query) {
  if (!query) { showMessage('Please enter a search term'); return; }
  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}`);
    const data = await res.json();
    if(data.Response === "False") {
      showMessage(data.Error);
      grid.innerHTML = '<div class="small">No results</div>';
      return;
    }
    renderMovies(data.Search);
  } catch (e) {
    console.error(e);
    showMessage('Error fetching movies');
  }
}

async function getMovieDetails(imdbID) {
  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${imdbID}&plot=full`);
    const data = await res.json();
    if(data.Response === "False") {
      showMessage(data.Error);
      return null;
    }
    return data;
  } catch (e) {
    console.error(e);
    showMessage('Error fetching movie details');
    return null;
  }
}

/* Load curated movie lists */
async function loadCuratedMovies(list) {
  grid.innerHTML = '<div class="small">Loading movies...</div>';
  let results = [];
  for (const title of list) {
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(title)}`);
      const data = await res.json();
      if (data && data.Response !== "False") {
        results.push(data);
      }
    } catch (e) { continue; }
  }
  renderMovies(results);
}

// Render movies
function renderMovies(movies) {
  grid.innerHTML = '';
  if (!movies || movies.length === 0) { grid.innerHTML = '<div class="small">No results</div>'; return; }
  movies.forEach(m => {
    const poster = m.Poster !== 'N/A' ? m.Poster : '';
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <div class="poster" style="background-image:url('${poster}')"></div>
      <div class="meta">
        <div class="title">${escapeHtml(m.Title)}</div>
        <div class="sub small">${m.Year} • ${m.Type || 'Movie'}</div>
      </div>`;
    div.addEventListener('click', () => openMovie(m.imdbID));
    grid.appendChild(div);
  });
}

// Modal functions
async function openMovie(imdbID) {
  activeMovie = await getMovieDetails(imdbID);
  if (!activeMovie) return;

  mdPoster.style.backgroundImage = activeMovie.Poster && activeMovie.Poster !== 'N/A' ? `url(${activeMovie.Poster})` : 'linear-gradient(90deg,#021126,#012033)';
  mdTitle.textContent = activeMovie.Title;
  mdInfo.textContent = `${activeMovie.Year} • ${activeMovie.Runtime} • ${activeMovie.Genre}`;
  mdOverview.textContent = activeMovie.Plot || 'No description available.';

  mdDirector.textContent = activeMovie.Director || 'N/A';
  mdActors.textContent = activeMovie.Actors || 'N/A';
  mdGenre.textContent = activeMovie.Genre || 'N/A';
  mdRating.textContent = activeMovie.imdbRating && activeMovie.imdbRating !== 'N/A' ? `${activeMovie.imdbRating} / 10` : '--';
  mdBoxOffice.textContent = activeMovie.BoxOffice || 'N/A';
  mdAwards.textContent = activeMovie.Awards || 'N/A';

  selectedStars = 0; setStarUI(0);
  reviewerName.value = ''; reviewText.value = '';
  updateReviewsUI(activeMovie.imdbID);

  modal.classList.add('show');
}

closeModal.addEventListener('click', () => { modal.classList.remove('show'); activeMovie = null; });
modal.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.remove('show'); activeMovie = null; } });

// Ratings & Reviews (LocalStorage)
function storageKey(id) { return `movie_reviews_${id}`; }
function getReviews(id) { try { return JSON.parse(localStorage.getItem(storageKey(id)) || '[]'); } catch (e) { return []; } }
function saveReviews(id, arr) { localStorage.setItem(storageKey(id), JSON.stringify(arr)); }

function updateReviewsUI(id) {
  const arr = getReviews(id);
  reviewsList.innerHTML = '';
  if (arr.length === 0) { reviewsList.innerHTML = '<div class="small">No reviews yet — be the first!</div>'; avgRating.textContent = '--'; return; }
  const avg = (arr.reduce((s, r) => s + (r.rating || 0), 0) / arr.length).toFixed(1);
  avgRating.textContent = `${avg} ★ (${arr.length})`;
  arr.slice().reverse().forEach(r => {
    const d = document.createElement('div'); d.className = 'review';
    d.innerHTML = `<div style="font-weight:700">${escapeHtml(r.name || 'Anonymous')} <span class="small">• ${r.rating || 0} ★</span></div>
                   <div class="rmeta">${new Date(r.date).toLocaleString()}</div>
                   <div style="margin-top:6px">${escapeHtml(r.text || '')}</div>`;
    reviewsList.appendChild(d);
  });
}

function setStarUI(n) {
  selectedStars = n;
  Array.from(starInput.querySelectorAll('i')).forEach(i => {
    const v = Number(i.dataset.star);
    i.className = v <= n ? 'fa-solid fa-star' : 'fa-regular fa-star';
  });
}

starInput.addEventListener('click', (e) => {
  if (e.target && e.target.matches('i')) {
    const v = Number(e.target.dataset.star);
    setStarUI(v === selectedStars ? 0 : v);
  }
});

saveReview.addEventListener('click', () => {
  if (!activeMovie) return showMessage('No movie selected');
  const name = reviewerName.value.trim();
  const text = reviewText.value.trim();
  if (!selectedStars) { showMessage('Please select a star rating'); return; }
  const arr = getReviews(activeMovie.imdbID);
  arr.push({ name, text, rating: selectedStars, date: new Date().toISOString() });
  saveReviews(activeMovie.imdbID, arr);
  updateReviewsUI(activeMovie.imdbID);
  reviewerName.value = ''; reviewText.value = ''; setStarUI(0);
  showMessage('Review saved!');
  renderSavedReviews();
});

// Saved reviews grid
function renderSavedReviews() {
  savedList.innerHTML = '';
  for (let k in localStorage) {
    if (k.startsWith('movie_reviews_')) {
      const arr = getReviews(k.replace('movie_reviews_', ''));
      if (arr.length > 0) {
        const sample = arr[arr.length - 1];
        const div = document.createElement('div'); div.className = 'card';
        div.innerHTML = `<div class="meta"><div class="title">Review for ${k.replace('movie_reviews_', '')}</div>
                         <div class="sub small">${arr.length} review(s)</div>
                         <div class="small">Latest: ${escapeHtml(sample.text || '')}</div></div>`;
        savedList.appendChild(div);
      }
    }
  }
}

// Events
searchBtn.addEventListener('click', () => searchMovies(searchInput.value.trim()));
searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') searchMovies(searchInput.value.trim()); });

tabRecent.addEventListener('click', () => {
  tabRecent.classList.add('active'); tabTelugu.classList.remove('active');
  homeTitle.textContent = 'Recent Movies';
  loadCuratedMovies(RECENT_MOVIES);
});

tabTelugu.addEventListener('click', () => {
  tabTelugu.classList.add('active'); tabRecent.classList.remove('active');
  homeTitle.textContent = 'Telugu Movies';
  loadCuratedMovies(TELUGU_MOVIES);
});

// On load: show Recent Movies
window.addEventListener('DOMContentLoaded', () => {
  renderSavedReviews();
  loadCuratedMovies(RECENT_MOVIES);
});
