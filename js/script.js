const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

burgerBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  burgerBtn.classList.toggle("active");
});
const navLinks = document.querySelectorAll(".header__nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    if (window.innerWidth <= 768) {
      navMenu.classList.remove("open");
    }
  });
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navMenu.classList.remove("open");
  }
});

const CONFIG = {
    API_KEY: '3fcb4310-c093-4f69-a4a0-0ec351ccb787',
    BASE_URL: 'https://kinopoiskapiunofficial.tech/api/v2.2/films/collections?type=TOP_POPULAR_ALL',
};
let currentPage = 1;

async function fetchMovies(page) {
    try {
        const response = await fetch(`${CONFIG.BASE_URL}&page=${page}`, {
            method: 'GET',
            headers: {
                'X-API-KEY': CONFIG.API_KEY,
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) throw new Error(`Ошибка: ${response.status}`);
        
        const data = await response.json();
        renderMovies(data.items);
        updatePaginationUI(page, data.totalPages);
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error("Детали ошибки в консоли:", error);
        document.getElementById('movie-grid').innerHTML = `<p>Ошибка загрузки данных: ${error.message}</p>`;
    }
}



function renderMovies(movies) {
    const grid = document.getElementById('movie-grid');
    grid.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <div class="poster-wrapper">
                <img src="${movie.posterUrlPreview}" alt="${movie.nameRu || 'Без названия'}">
            </div>
            <div class="movie-info">
                <h3>${movie.nameRu || movie.nameEn}</h3>
                <span class="rating">${movie.ratingKinopoisk || '—'}</span>
            </div>
        </div>
    `).join('');
}

function updatePaginationUI(current, total) {
    document.getElementById('page-info').innerText = `Страница ${current} из ${total}`;
    document.getElementById('prev-btn').disabled = current === 1;
    document.getElementById('next-btn').disabled = current >= total;
}

document.getElementById('prev-btn').onclick = () => {
    if (currentPage > 1) fetchMovies(--currentPage);
};

document.getElementById('next-btn').onclick = () => {
    fetchMovies(++currentPage);
};

fetchMovies(currentPage);


function renderMovies(movies) {
    const grid = document.getElementById('movie-grid');
    grid.innerHTML = movies.map(movie => `
        <a href="film.html?id=${movie.kinopoiskId}" class="movie-card">
            <div class="poster-wrapper">
                <img src="${movie.posterUrlPreview}" alt="${movie.nameRu || 'Без названия'}">
            </div>
            <div class="movie-info">
                <h3>${movie.nameRu || movie.nameEn}</h3>
                <span class="rating">${movie.ratingKinopoisk || '—'}</span>
            </div>
        </a>
    `).join('');
}
const subscribeForm = document.querySelector('.subscribe__form');

if (subscribeForm) {
  subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = subscribeForm.querySelector('.subscribe__input');
    console.log("Новая подписка на рассылку:", emailInput.value);
    emailInput.value = "";
    alert("Спасибо за подписку!");
  });
}