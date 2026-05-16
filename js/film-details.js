const API_KEY = "3fcb4310-c093-4f69-a4a0-0ec351ccb787";
const API_URL_DETAILS = "https://kinopoiskapiunofficial.tech/api/v2.2/films/";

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

async function getMovieDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const filmId = urlParams.get("id");

  if (!filmId) {
    document.getElementById("loader").innerHTML =
      "<h2>Ошибка: Фильм не выбран</h2>";
    return;
  }

  try {
    const response = await fetch(API_URL_DETAILS + filmId, {
      method: "GET",
      headers: {
        "X-API-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) throw new Error("Фильм не найден");
    const movieData = await response.json();

    renderMovie(movieData);
    fetchActors(filmId);
  } catch (error) {
    console.error(error);
    document.getElementById("loader").innerText = "Ошибка при загрузке фильма.";
  }
}

function renderMovie(movie) {
  document.getElementById("poster").src = movie.posterUrl;
  document.getElementById("title").innerText = movie.nameRu || movie.nameEn;
  document.getElementById("year").innerText = movie.year;
  document.getElementById("rating").innerText =
    movie.ratingKinopoisk || movie.ratingImdb || "—";
  document.getElementById("description").innerText =
    movie.description || "Описание отсутствует.";

  const content = document.getElementById("film-content");
  document.getElementById("loader").style.display = "none";

  content.style.display = "block";
  content.style.opacity = "0";
  setTimeout(() => {
    content.style.transition = "opacity 0.5s ease";
    content.style.opacity = "1";
  }, 10);
}

async function fetchActors(filmId) {
  try {
    const response = await fetch(
      `https://kinopoiskapiunofficial.tech/api/v1/staff?filmId=${filmId}`,
      {
        method: "GET",
        headers: {
          "X-API-KEY": API_KEY,
          "Content-Type": "application/json",
        },
      },
    );
    const staff = await response.json();
    const actors = staff
      .filter((person) => person.professionKey === "ACTOR")
      .slice(0, 10);
    renderActors(actors);
  } catch (error) {
    console.error("Ошибка загрузки актеров:", error);
  }
}

function renderActors(actors) {
  const grid = document.getElementById("actors-grid");
  if (!grid) return;

  grid.innerHTML = actors
    .map(
      (actor) => `
        <a href="person.html?id=${actor.staffId}" class="actor-card">
            <img src="${actor.posterUrl}" alt="${actor.nameRu}" class="actor-img">
            <div class="actor-info">
                <p class="actor-name">${actor.nameRu || actor.nameEn}</p>
                <p class="actor-role">${actor.description || "Актер"}</p>
            </div>
        </a>
    `,
    )
    .join("");
}
const subscribeForm = document.querySelector(".subscribe__form");

if (subscribeForm) {
  subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailInput = subscribeForm.querySelector(".subscribe__input");
    console.log("Новая подписка на рассылку:", emailInput.value);

    emailInput.value = "";

    alert("Спасибо за подписку!");
  });
}
getMovieDetails();

