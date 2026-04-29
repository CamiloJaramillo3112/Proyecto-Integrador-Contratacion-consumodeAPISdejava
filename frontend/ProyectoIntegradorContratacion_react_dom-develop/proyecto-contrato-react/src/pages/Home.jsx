import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="page hero">
      <section className="hero-content">
        <span className="eyebrow">Proyecto integrador</span>
        <h1>Gestion de contratacion moderna</h1>
        <p>Aplicacion completa en React consumiendo una API Spring Boot para administrar usuarios, empleados y contratos de manera clara, responsive y funcional.</p>
        <div className="actions">
          <Link className="primary-link" to="/contratos">Abrir panel</Link>
          <Link className="secondary-link" to="/login">Iniciar sesion</Link>
        </div>
      </section>
      <section className="stats-grid" aria-label="Resumen">
        <article><strong>CRUD</strong><span>Contratos</span></article>
        <article><strong>API</strong><span>Spring Boot</span></article>
        <article><strong>UI</strong><span>Responsive</span></article>
      </section>
    </main>
  );
}

export default Home;
