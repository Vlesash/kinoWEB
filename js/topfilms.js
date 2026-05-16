const TOP_CONFIG = {
    API_KEY: '3fcb4310-c093-4f69-a4a0-0ec351ccb787',
    BASE_URL: 'https://kinopoiskapiunofficial.tech/api/v2.2/films/collections?type=TOP_250_MOVIES',
};

let topCurrentPage = 1;

async function fetchTopMovies(page) {
    try {
        const response = await fetch(`${TOP_CONFIG.BASE_URL}&page=${page}`, {
            method: 'GET',
            headers: {
                'X-API-KEY': TOP_CONFIG.API_KEY,
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) throw new Error('Ошибка сети');
        const data = await response.json();
        renderMovies(data.items); 
        updateTopPagination(page, data.totalPages);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error("Ошибка:", error);
        document.getElementById('top-movie-grid').innerHTML = `<p>Не удалось загрузить фильмы.</p>`;
    }
}

function renderMovies(movies) {
    const grid = document.getElementById('top-movie-grid');
    
    if (!movies || movies.length === 0) {
        grid.innerHTML = `<p class="error-msg">Фильмы не найдены.</p>`;
        return;
    }

    grid.innerHTML = movies.map(movie => {
        const id = movie.kinopoiskId || movie.filmId; 
        const title = movie.nameRu || movie.nameEn || 'Без названия';
        const rating = movie.ratingKinopoisk || movie.rating || '—';

        return `
        <a href="film.html?id=${id}" class="movie-card">
            <div class="poster-wrapper">
                <img src="${movie.posterUrlPreview}" alt="${title}" loading="lazy">
            </div>
            <div class="movie-info">
                <h3>${title}</h3>
                <span class="rating">${rating}</span>
            </div>
        </a>
        `;
    }).join('');
}

function updateTopPagination(current, total) {
    const pageInfo = document.getElementById('top-page-info');
    if (pageInfo) {
        pageInfo.innerText = `Страница ${current} из ${total}`;
    }
    document.getElementById('prev-top').disabled = current === 1;
    document.getElementById('next-top').disabled = current >= total;
}

document.getElementById('prev-top').onclick = () => {
    if (topCurrentPage > 1) fetchTopMovies(--topCurrentPage);
};

document.getElementById('next-top').onclick = () => {
    fetchTopMovies(++topCurrentPage);
};

fetchTopMovies(topCurrentPage);

