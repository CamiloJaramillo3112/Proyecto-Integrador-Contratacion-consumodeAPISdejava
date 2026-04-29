import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="page auth-page">
      <section className="card auth-card">
        <span className="eyebrow">404</span>
        <h1>Pagina no encontrada</h1>
        <p className="hint">La ruta que intentas abrir no existe.</p>
        <Link className="primary-link" to="/">Volver al inicio</Link>
      </section>
    </main>
  );
}

export default NotFound;
