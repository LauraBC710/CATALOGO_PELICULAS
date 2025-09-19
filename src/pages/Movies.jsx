import { useState, useEffect } from "react";
import { getMovies, deleteMovie, editMovie } from "../services/movieService";
import MovieForm from "../components/MovieForm";
import MovieCard from "../components/MovieCard";
import MovieSearch from "../components/MovieSearch";
import "../styles/Movies.css"; 

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    year: "",
    director: "",
    genre: "",
    poster: ""
  });

  const loadMovies = () => setMovies(getMovies());

  useEffect(() => {
    loadMovies();
  }, []);

  const handleDelete = (index) => {
    deleteMovie(index);
    loadMovies();
  };

  const handleEditClick = (index) => {
    setEditingIndex(index);
    setEditForm(movies[index]);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    editMovie(editingIndex, editForm);
    setEditingIndex(null);
    loadMovies();
  };

  return (
    <div className="movies-container">
      <h2 className="movies-title">Catálogo de Películas 🎬</h2>

      {/* Buscar películas en OMDb */}
      <MovieSearch onMovieAdded={loadMovies} />

      {/* Formulario manual */}
      <MovieForm onMovieAdded={loadMovies} />

      {/* Formulario editar */}
      {editingIndex !== null && (
        <form onSubmit={handleEditSubmit} className="edit-form">
          <h3 className="edit-title">Editar Película</h3>
          <input
            name="title"
            value={editForm.title}
            onChange={(e) =>
              setEditForm({ ...editForm, title: e.target.value })
            }
            className="edit-input"
          />
          <input
            name="year"
            value={editForm.year}
            onChange={(e) =>
              setEditForm({ ...editForm, year: e.target.value })
            }
            type="number"
            className="edit-input"
          />
          <input
            name="director"
            value={editForm.director}
            onChange={(e) =>
              setEditForm({ ...editForm, director: e.target.value })
            }
            className="edit-input"
          />
          <input
            name="genre"
            value={editForm.genre}
            onChange={(e) =>
              setEditForm({ ...editForm, genre: e.target.value })
            }
            className="edit-input"
          />
          <button className="edit-button">Guardar Cambios</button>
        </form>
      )}

      {/* Lista de películas */}
      <div className="movies-list">
        {movies.length === 0 ? (
          <p className="no-movies">No tienes películas registradas aún.</p>
        ) : (
          movies.map((movie, i) => (
            <MovieCard
              key={i}
              movie={movie}
              onDelete={() => handleDelete(i)}
              onEdit={() => handleEditClick(i)}
            />
          ))
        )}
      </div>
    </div>
  );
}
