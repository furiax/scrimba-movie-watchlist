const searchBtn = document.getElementById("search-btn");
const input = document.getElementById("search-input");
const movieList = document.getElementById("movielist");

searchBtn.addEventListener("click", async () => {
  const res = await fetch(
    `https://www.omdbapi.com/?s=${input.value}&type=movie&apikey=`
  );
  const data = await res.json();

  if (data.Response === "False") {
    movieList.innerHTML = `Unable to find what you're looking for. Please try another search.`;
    return;
  }

  movieList.innerHTML = "";
  let listOfMovies = "";

  for (const movie of data.Search) {
    const res = await fetch(
      `https://www.omdbapi.com/?i=${movie.imdbID}&apikey=`
    );
    const movieInfo = await res.json();

    listOfMovies += `
            <div class="movie-info">
                <img src="${movieInfo.Poster}" class="movie-poster">
                <p class="movie-title">
                    ${movieInfo.Title}
                    <span class="movie-rating">⭐ ${movieInfo.imdbRating}</span>
                </p>
                <p class="movie-details">
                    <span class="movie-runtime">${movieInfo.Runtime}</span>
                    <span class="movie-genre">${movieInfo.Genre}</span>
                    <span class="add-watch" data-id="${movieInfo.imdbID}">
                        <img src="./img/plus-icon.png" class="add-watch-icon" > add to watchlist
                    </span>
                </p>
                <p class="movie-plot">${movieInfo.Plot}</p>
            </div>
        `;
  }
  movieList.innerHTML = listOfMovies;
  const addWatchBtns = document.querySelectorAll(".add-watch");
  addWatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const movieId = btn.dataset.id;
      let watchlist = JSON.parse(localStorage.getItem("myWatchlist")) || [];
      if (!watchlist.includes(movieId)) {
        watchlist.push(movieId);
      }
      localStorage.setItem("myWatchlist", JSON.stringify(watchlist));
    });
  });
});
