const movieName = document.getElementById("movieName");
const releaseDate = document.getElementById("releaseDate");
const addBtn = document.getElementById("addBtn");
const movieList = document.getElementById("movieList");
const removeBtn = document.getElementById("removeBtn");

let movies = JSON.parse(localStorage.getItem("movies")) || [];

function checkInputs() {
  addBtn.disabled = !(movieName.value.trim() && releaseDate.value);
}

movieName.addEventListener("input", checkInputs);
releaseDate.addEventListener("input", checkInputs);

function renderMovies() {
  movieList.innerHTML = "";
  movies.forEach((movie) => {
    const li = document.createElement("li");
    li.textContent = `${movie.name} (${movie.date})`;
    movieList.appendChild(li);
  });
}

removeBtn.addEventListener("click", () => {
  movies.pop();

  localStorage.setItem("movies", JSON.stringify(movies));
  renderMovies();
});

addBtn.addEventListener("click", () => {
  const newMovie = {
    name: movieName.value.trim(),
    date: releaseDate.value,
  };

  movies.push(newMovie);

  localStorage.setItem("movies", JSON.stringify(movies));

  renderMovies();
});

removeBtn.addEventListener("click", () => {});

renderMovies();
