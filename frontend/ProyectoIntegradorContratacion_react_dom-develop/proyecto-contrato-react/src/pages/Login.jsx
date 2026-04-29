import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Login() {
  const [documento, setDocumento] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!documento.trim()) return setError('Ingresa tu numero de documento.');
    setLoading(true);
    const response = await login(documento.trim());
    setLoading(false);
    if (!response.ok) return setError(response.message);
    setError('');
    navigate('/contratos');
  };

  return (
    <main className="page auth-page">
      <section className="card auth-card glass-card">
        <span className="eyebrow">Acceso seguro</span>
        <h1>Inicio de sesion</h1>
        <p className="hint">Usuario demo: documento <strong>123456789</strong></p>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label htmlFor="documento">Documento</label>
          <input id="documento" value={documento} onChange={(e) => setDocumento(e.target.value)} placeholder="123456789" />
          <button type="submit" disabled={loading}>{loading ? 'Ingresando...' : 'Ingresar'}</button>
        </form>
        <p className="small-text">No tienes cuenta? <Link to="/register">Registrate</Link></p>
      </section>
    </main>
  );
}

export default Login;
