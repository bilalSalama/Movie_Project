// ============================
// 1- Bundled Film Data
// ============================
// Static demo: the film data is bundled with the page in films-lists.js,
// films-movies.js and films-cast.js. There is no API key and no network
// request to any film API.

const DATA = {
  genres: FILM_LISTS.genres,
  trending: FILM_LISTS.trending,
  release: FILM_LISTS.release,
  topRated: FILM_LISTS.topRated,
  byGenre: FILM_LISTS.byGenre,
  movies: FILM_MOVIES,
  cast: FILM_CAST,
};

// ============================
// 2- Shared Functions
// ============================

// ! Create Image
function createImage(posterPath, textAlt) {
  const image = document.createElement("div");
  image.className = "image";

  const img = document.createElement("img");

  img.src = `https://image.tmdb.org/t/p/w500${posterPath}`;
  img.alt = textAlt;
  img.loading = "lazy";

  image.appendChild(img);

  return image;
}

// ! Create Card
function createCard(moveId) {
  const card = document.createElement("div");
  card.className = "card";

  if (moveId) {
    card.dataset.movieId = moveId;
  }

  return card;
}

// ! Create Bullets
function createBullets(slider, length) {
  const number = Math.ceil(length / 5);

  for (let i = 0; i < number; i++) {
    const span = document.createElement("span");

    if (i === 0) {
      span.className = "active";
    }

    slider.appendChild(span);
  }
}

// ! Local data helpers
const moviesById = DATA.movies;

function fullMovie(id) {
  const movie = moviesById[String(id)];

  if (!movie) {
    return null;
  }

  return {
    ...movie,
    origin_country:
      movie.origin_country && movie.origin_country.length
        ? movie.origin_country
        : ["N/A"],
    runtime: movie.runtime || 0,
    vote_average: Number(movie.vote_average) || 0,
    genres: movie.genres || [],
  };
}

// ! Genres Data
let genresData = null;
function getGenres() {
  if (!genresData) {
    genresData = DATA.genres;
  }

  return Promise.resolve(genresData);
}

// ============================
// 3- Section Functions
// ============================

// ? 1- Load Genres
async function loadGenres() {
  const imageContainer = document.querySelector("#genres .slides");
  const slider = document.querySelector("#genres .slider-bullets");

  if (!imageContainer) {
    return;
  }

  const genres = await getGenres();

  let count = 0;

  for (let i = 0; i < genres.length; i++) {
    const ele = genres[i];
    const sectionMovies = DATA.byGenre[String(ele.id)] || [];

    const card = createCard();

    card.dataset.genreId = ele.id;
    card.dataset.genreName = ele.name;

    if (sectionMovies.length > 0) {
      const movie = sectionMovies[0];

      const img = createImage(movie.poster_path, movie.title);

      card.appendChild(img);

      const info = document.createElement("div");

      info.className = "info";

      const title = document.createElement("p");

      title.innerHTML = ele.name;

      info.appendChild(title);

      const icon = document.createElement("div");

      icon.innerHTML = `<i class="fa-solid fa-arrow-right"></i>`;

      info.appendChild(icon);

      card.appendChild(info);

      imageContainer.appendChild(card);
    }
    count++;
  }

  createBullets(slider, count);
}

// ? 2- Load Top 10
async function loadTop10() {
  const imageContainer = document.querySelector("#top10 .slides");
  const slider = document.querySelector("#top10 .slider-bullets");

  if (!imageContainer) {
    return;
  }

  const genres = await getGenres();

  let count = 0;

  for (let i = 0; i < genres.length; i++) {
    const ele = genres[i];
    const sectionMovies = DATA.byGenre[String(ele.id)] || [];

    const card = createCard();

    card.dataset.genreId = ele.id;
    card.dataset.genreName = ele.name;

    if (sectionMovies.length > 0) {
      const movie = sectionMovies[0];

      const img = createImage(movie.poster_path, movie.title);
      card.appendChild(img);

      const info = document.createElement("div");
      info.className = "info top";

      const title = document.createElement("p");
      title.innerHTML = ele.name;

      info.appendChild(title);

      const icon = document.createElement("div");
      icon.innerHTML = `<i class="fa-solid fa-arrow-right"></i>`;

      info.appendChild(icon);

      card.appendChild(info);

      imageContainer.appendChild(card);

      count++;
    }
  }
  createBullets(slider, count);
}

// ? 3- Load Trending
async function loadTrending() {
  const imageContainer = document.querySelector("#trending .slides");
  const slider = document.querySelector("#trending .slider-bullets");

  if (!imageContainer) {
    return;
  }

  const data = { results: DATA.trending };

  let count = 0;

  for (let i = 0; i < data.results.length; i++) {
    const ele = data.results[i];
    const movieDetails = fullMovie(ele.id);

    if (!ele.poster_path || !movieDetails) {
      continue;
    }

    const card = createCard(ele.id);

    const img = createImage(ele.poster_path, ele.title);

    card.appendChild(img);

    const info = document.createElement("div");

    info.className = "info-trending";

    const time = document.createElement("div");

    time.className = "time";

    time.innerHTML = `
      <i class="fa-regular fa-clock"></i>
      ${Math.floor(movieDetails.runtime / 60)}h
      ${Math.floor(movieDetails.runtime % 60)}min
    `;

    info.appendChild(time);

    const shows = document.createElement("div");

    shows.className = "shows";

    shows.innerHTML = `
      <i class="fa-solid fa-eye"></i>
      <span>${Math.floor(movieDetails.runtime * 10)}K</span>
    `;

    info.appendChild(shows);

    card.appendChild(info);

    imageContainer.appendChild(card);

    count++;
  }

  createBullets(slider, count);
}

// ? 4- Load Release
async function loadRelease() {
  const imageContainer = document.querySelector("#release .slides");
  const slider = document.querySelector("#release .slider-bullets");

  if (!imageContainer) {
    return;
  }

  let count = 0;

  DATA.release.forEach((ele) => {
    if (!ele.poster_path) {
      return;
    }

    const card = createCard(ele.id);

    const img = createImage(ele.poster_path, ele.title);

    card.appendChild(img);

    const released = document.createElement("div");

    released.className = "info-released";

    released.innerHTML = ele.release_date;

    card.appendChild(released);

    imageContainer.appendChild(card);

    count++;
  });

  createBullets(slider, count);
}

// ? 5- Load Popular
async function loadPopular() {
  const imageContainer = document.querySelector("#populer .slides");
  const slider = document.querySelector("#populer .slider-bullets");

  if (!imageContainer) {
    return;
  }

  let count = 0;

  DATA.topRated.forEach((ele) => {
    if (!ele.poster_path) {
      return;
    }

    const card = createCard(ele.id);

    const img = createImage(ele.poster_path, ele.title);

    card.appendChild(img);

    const populer = document.createElement("div");

    populer.className = "info-watch";

    const star = document.createElement("div");

    star.className = "star";

    star.innerHTML = `
        <i class="fa-solid fa-star"></i>
        ${Number(ele.vote_average).toFixed(1)}
      `;

    populer.appendChild(star);

    card.appendChild(populer);

    imageContainer.appendChild(card);

    count++;
  });

  createBullets(slider, count);
}

// ? 6- Movies By Genre
async function loadGenreMovies(genreId, limit) {
  const results = DATA.byGenre[String(genreId)] || [];

  if (limit) {
    return results.slice(0, limit);
  }
  return results;
}

// ? 7- Movie By Id
async function loadMovie(movieId) {
  return fullMovie(movieId);
}

// ? 8- Cast By Id
async function loadCastWark(movieId) {
  return DATA.cast[String(movieId)] || [];
}

// ? 9- Search Movies
async function searchMovies(query, signal) {
  const text = String(query).toLowerCase();

  const results = Object.values(DATA.movies)
    .filter((movie) => movie.title && movie.title.toLowerCase().includes(text))
    .sort((a, b) => Number(b.vote_average) - Number(a.vote_average));

  return results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: Number(movie.vote_average) || 0,
  }));
}

// ============================
// 4- Load All Data
// ============================
async function loadAllData() {
  try {
    await Promise.all([
      loadGenres(),
      loadTop10(),
      loadTrending(),
      loadRelease(),
      loadPopular(),
    ]);

    // Fire after the page scripts have all run, so main.js has attached its listener.
    const fire = () => setTimeout(() => document.dispatchEvent(new Event("apiReady")), 0);

    if (document.readyState === "complete") {
      fire();
    } else {
      window.addEventListener("load", fire, { once: true });
    }
  } catch (error) {
    console.log(error);
  }
}

// ============================
// 5- Run
// ============================
loadAllData();
