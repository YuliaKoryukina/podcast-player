const API_BASE = "https://listen-api.listennotes.com/api/v2";

function renderPodcasts(podcasts) {
  const grid = document.querySelector(".podcast-grid");

  grid.innerHTML = podcasts.map((podcast) => `
    <article class="podcast-card">
      <img
        class="podcast-card__image"
        src="${podcast.thumbnail || podcast.image}"
        alt="${podcast.title}"
        width="180"
        height="180"
        loading="lazy"
      >
      <h3 class="podcast-card__title">${podcast.title}</h3>
      <p class="podcast-card__author">${podcast.publisher}</p>
    </article>
  `).join("");
}

// fetch(`${API_BASE}/best_podcasts?sort=recent_published_first&page=1`, {
//   headers: {
//     Accept: "application/json",
//     "X-ListenAPI-Key": API_KEY,
//   },
// })
//   .then((res) => res.json())
//   .then((data) => {
//     console.log(data);              // для проверки в Console
//     renderPodcasts(data.podcasts);  // отрисовка на странице
//   })
//   .catch((err) => console.error(err));