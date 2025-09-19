import { useState } from "react";
import { addMovie } from "../services/movieService";
import "../styles/MovieForm.css"; 

export default function MovieForm({ onMovieAdded }) {
  const [form, setForm] = useState({
    title: "",
    year: "",
    director: "",
    genre: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.year) {
      alert("El título y el año son obligatorios");
      return;
    }
    addMovie(form);
    onMovieAdded();
    setForm({ title: "", year: "", director: "", genre: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="movie-form">
      <h3 className="form-title">Agregar Película</h3>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Título"
      />
      <input
        name="year"
        value={form.year}
        onChange={handleChange}
        placeholder="Año"
        type="number"
      />
      <input
        name="director"
        value={form.director}
        onChange={handleChange}
        placeholder="Director"
      />
      <input
        name="genre"
        value={form.genre}
        onChange={handleChange}
        placeholder="Género"
      />
      <button type="submit" className="btn-add">
        Agregar
      </button>
    </form>
  );
}
