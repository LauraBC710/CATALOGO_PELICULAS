import { Link, useNavigate } from "react-router-dom";
import { getSession, logoutUser } from "../services/authService";
import "../styles/Navbar.css"; 

export default function Navbar() {
  const user = getSession();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">🎬 PeliFav</h1>
        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/" className="navbar-link">Dashboard</Link>
              <Link to="/movies" className="navbar-link">Películas</Link>
              <button onClick={handleLogout} className="navbar-btn">Salir</button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">Iniciar Sesión</Link>
              <Link to="/register" className="navbar-link">Registro</Link>
            </>
          )} 
        </div>
      </div>
    </nav>
  );
}
