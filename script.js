// Тестовый API.
const API_BASE = "https://listen-api-test.listennotes.com/api/v2";

// Реальный API :
// const API_BASE = "https://listen-api.listennotes.com/api/v2";

function getHeaders() {
  const headers = { Accept: "application/json" };

  // Реальный ключ (production API_BASE):
  // headers["X-ListenAPI-Key"] = API_KEY;

  return headers;
}

function renderPodcasts(podcasts) {
  const grid = document.querySelector(".podcast-grid");

  grid.innerHTML = podcasts.map((podcast) => `
    <article class="podcast-card">
      <img
        class="podcast-card__image"
        src="${podcast.thumbnail || podcast.image}"
        alt="${podcast.title}"
        width="220"
        height="220"
        loading="lazy"
      >
      <h3 class="podcast-card__title">${podcast.title}</h3>
      <p class="podcast-card__author">${podcast.publisher}</p>
    </article>
  `).join("");
}

fetch(`${API_BASE}/best_podcasts?sort=recent_published_first&page=1`, {
  headers: getHeaders(),
})
  .then((res) => res.json())
  .then((data) => {
    renderPodcasts(data.podcasts);
  })
  .catch((err) => console.error(err));
