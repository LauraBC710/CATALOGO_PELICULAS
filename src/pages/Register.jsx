import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar campos vacíos
    if (!form.name || !form.email || !form.password) {
      alert("Todos los campos son obligatorios");
      return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailRegex.test(form.email)) {
      alert("Por favor ingresa un correo válido (ejemplo: usuario@dominio.com)");
      return;
    }

    // Validar contraseña
    const passwordRegex = /^(?=.*[A-Za-z]).{8,}$/;
    if (!passwordRegex.test(form.password)) {
      alert("La contraseña debe tener al menos 8 caracteres y contener al menos una letra");
      return;
    }

    // Registro exitoso
    registerUser(form);
    alert("Usuario registrado con éxito");
    navigate("/login");
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Registro</h2>
        <form onSubmit={handleSubmit} className="register-form">
          <input
            name="name"
            placeholder="Nombre"
            onChange={handleChange}
            className="register-input"
          />
          <input
            name="email"
            type="email"
            placeholder="Correo"
            onChange={handleChange}
            className="register-input"
          />
          <input
            name="password"
            type="password"
            placeholder="Contraseña"
            onChange={handleChange}
            className="register-input"
          />
          <button type="submit" className="register-btn">Registrarse</button>
        </form>
      </div>
    </div>
  );
}
