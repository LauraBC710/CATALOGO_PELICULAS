import { useState } from "react";
import { searchMovies } from "../services/omdbService";
import { addMovie } from "../services/movieService";
import "../styles/MovieSearch.css";

export default function MovieSearch({ onMovieAdded }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Buscar en OMDb
  const handleSearch = async (e) => {
    e.preventDefault();
    const data = await searchMovies(query);
    setResults(data);
  };

  // Agregar al catálogo
  const handleAdd = (movie) => {
    addMovie({
      title: movie.Title,
      year: movie.Year,
      director: "N/A",
      genre: "N/A",
      poster: movie.Poster,
    });
    onMovieAdded();
    alert(`Película "${movie.Title}" agregada a favoritos`);
  };

  return (
    <div className="movie-search">
      <h3 className="search-title">Buscar en OMDb</h3>

      {/* Formulario búsqueda */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar película..."
        />
        <button type="submit" className="btn-search">
          Buscar
        </button>
      </form>

      {/* Resultados */}
      <div className="search-results">
        {results.map((movie, i) => (
          <div key={i} className="movie-result">
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="movie-poster"
            />
            <h4 className="movie-name">{movie.Title}</h4>
            <p className="movie-year">{movie.Year}</p>
            <button
              onClick={() => handleAdd(movie)}
              className="btn-add-movie"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
