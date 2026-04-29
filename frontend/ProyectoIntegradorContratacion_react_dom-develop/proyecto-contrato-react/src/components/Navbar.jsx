import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <Link className="brand" to="/"><span>HRM</span> Contratacion</Link>
      <nav className="nav">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/contratos">Contratos</NavLink>
        <NavLink to="/empleados">Empleados</NavLink>
        {!user && <NavLink to="/login">Login</NavLink>}
        {!user && <NavLink to="/register">Registro</NavLink>}
        {user && <span className="user-name">{user.nombres}</span>}
        {user && <button className="logout-btn" onClick={logout}>Salir</button>}
      </nav>
    </header>
  );
}

export default Navbar;
