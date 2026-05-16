const API_KEY = "3fcb4310-c093-4f69-a4a0-0ec351ccb787";
const API_URL_PERSON = "https://kinopoiskapiunofficial.tech/api/v1/staff/";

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

async function getPersonDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const personId = urlParams.get("id");

  if (!personId) {
    document.getElementById("loader").innerText = "ID актера не найден в URL";
    return;
  }
  try {
    const response = await fetch(API_URL_PERSON + personId, {
      method: "GET",
      headers: {
        "X-API-KEY": API_KEY,
      },
    });

    if (!response.ok) throw new Error("Ошибка сервера");

    const data = await response.json();
    const uniqueFilms = data.films.filter(
      (film, index, self) =>
        index === self.findIndex((f) => f.nameRu === film.nameRu),
    );

    document.getElementById("person-photo").src = data.posterUrl;
    document.getElementById("person-name").innerText =
      data.nameRu || data.nameEn;
    document.getElementById("profession").innerText =
      data.profession || "Деятель кино";
    document.getElementById("films-count").innerText = data.films.length;
    renderPersonMovies(uniqueFilms.slice(0, 15)); 

    document.getElementById("loader").style.display = "none";
    document.getElementById("person-content").style.display = "block";
  } catch (error) {
    console.error("Ошибка:", error);
  }
}

function renderPersonMovies(films) {
  const grid = document.getElementById("person-movies-grid");
  grid.innerHTML = films
    .map(
      (film) => `
        <a href="film.html?id=${film.filmId}" class="movie-card">
            <div class="movie-info">
                <h3>${film.nameRu || film.nameEn}</h3>
                <span class="rating">${film.rating || "—"}</span>
                <p>${film.description || "Роль неизвестна"}</p>
            </div>
        </a>
    `,
    )
    .join("");
}

getPersonDetails();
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
