import { getSession } from "./authService";

// Obtener películas del usuario en sesión
export function getMovies() {
  const user = getSession();
  if (!user) return [];
  const allMovies = JSON.parse(localStorage.getItem("movies")) || {};
  return allMovies[user.email] || [];
}

// Guardar películas del usuario
function saveMovies(movies) {
  const user = getSession();
  if (!user) return;
  let allMovies = JSON.parse(localStorage.getItem("movies")) || {};
  allMovies[user.email] = movies;
  localStorage.setItem("movies", JSON.stringify(allMovies));
}

// Agregar película
export function addMovie(movie) {
  let movies = getMovies();
  movies.push(movie);
  saveMovies(movies);
}

// Eliminar película por índice
export function deleteMovie(index) {
  let movies = getMovies();
  movies.splice(index, 1);
  saveMovies(movies);
}

// Editar película
export function editMovie(index, updatedMovie) {
  let movies = getMovies();
  movies[index] = updatedMovie;
  saveMovies(movies);
}
