import "../styles/MovieCard.css";

export default function MovieCard({ movie, onDelete, onEdit }) {
  return (
    <div className="movie-card">
      <div className="movie-info">
        <h4 className="movie-title">
          {movie.title} <span className="movie-year">({movie.year})</span>
        </h4>
        <p className="movie-meta">
          {movie.director} - {movie.genre}
        </p>
      </div>
      <div className="movie-actions">
        <button onClick={onEdit} className="btn-edit">Editar</button>
        <button onClick={onDelete} className="btn-delete">Eliminar</button>
      </div>
    </div>
  );
}
