let watchlistEl = document.getElementById("watchlist");
let watchlistArr = [];

document.addEventListener("DOMContentLoaded", () => {
  renderMovies();
});

function renderMovies() {
  watchlistArr = JSON.parse(localStorage.getItem("myWatchlist"));
  if (watchlistArr.length > 0) {
    watchlistEl.innerHTML = "";
    for (const movie of watchlistArr) {
      fetch(`https://www.omdbapi.com/?i=${movie}&apikey=`)
        .then((res) => res.json())
        .then((movieInfo) => {
          watchlistEl.innerHTML += `
                            <div class="movie-info">
                                <img src="${movieInfo.Poster}" class="movie-poster">
                                <p class="movie-title">
                                    ${movieInfo.Title}
                                    <span class="movie-rating">⭐ ${movieInfo.imdbRating}</span>
                                </p>
                                <p class="movie-details">
                                    <span class="movie-runtime">${movieInfo.Runtime}</span>
                                    <span class="movie-genre">${movieInfo.Genre}</span>
                                    <span class="remove" data-id="${movieInfo.imdbID}">
                                        <img src="./img/min-icon.png" class="remove-icon" >Remove
                                    </span>
                                </p>
                                <p class="movie-plot">${movieInfo.Plot}</p>
                            </div>
                        `;
          const removeBtns = document.querySelectorAll(".remove");
          removeBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
              const movieId = btn.dataset.id;
              if (watchlistArr.includes(movieId)) {
                const updatedWatchlist = watchlistArr.filter(
                  (id) => id !== movieId
                );
                localStorage.setItem(
                  "myWatchlist",
                  JSON.stringify(updatedWatchlist)
                );
                renderMovies();
              }
            });
          });
        });
    }
  } else {
    watchlistEl.innerHTML = `
            <div class="info">
                <p>Your watchlist is looking a little empty...</p>
                <a href="./index.html">
                    <img src="./img/plus-icon.png" class="plus-icon">
                    Let's add some movies!
                </a>
            </div>`;
  }
}
