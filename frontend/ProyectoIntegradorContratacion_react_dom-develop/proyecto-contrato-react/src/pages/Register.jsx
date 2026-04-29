import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const initialForm = {
  nombres: '',
  tipoDocumento: '',
  documento: '',
  edad: ''
};

function Register() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.nombres || !form.tipoDocumento || !form.documento || !form.edad) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    const response = await register({ ...form, edad: Number(form.edad) });

    if (!response.ok) {
      setError(response.message);
      return;
    }

    setError('');
    navigate('/contratos');
  };

  return (
    <main className="page auth-page">
      <section className="card auth-card glass-card">
        <span className="eyebrow">Nuevo usuario</span>
        <h1>Registro de usuario</h1>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label htmlFor="nombres">Nombres</label>
          <input id="nombres" name="nombres" value={form.nombres} onChange={handleChange} />

          <label htmlFor="tipoDocumento">Tipo de documento</label>
          <select id="tipoDocumento" name="tipoDocumento" value={form.tipoDocumento} onChange={handleChange}>
            <option value="">Seleccione...</option>
            <option value="CC">Cédula de ciudadanía</option>
            <option value="TI">Tarjeta de identidad</option>
            <option value="CE">Cédula de extranjería</option>
          </select>

          <label htmlFor="documento">Documento</label>
          <input id="documento" name="documento" value={form.documento} onChange={handleChange} />

          <label htmlFor="edad">Edad</label>
          <input id="edad" name="edad" type="number" min="1" value={form.edad} onChange={handleChange} />

          <button type="submit">Registrarme</button>
        </form>
      </section>
    </main>
  );
}

export default Register;
