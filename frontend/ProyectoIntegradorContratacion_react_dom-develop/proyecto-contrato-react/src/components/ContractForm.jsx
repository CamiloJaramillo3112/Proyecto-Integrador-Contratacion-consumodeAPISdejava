import { useEffect, useState } from 'react';

const initialForm = { idContrato: '', fechaInicio: '', fechaFin: '', tipoContrato: '', empleado: '', cargo: '', salario: '', estado: 'Activo' };

function ContractForm({ onSaveContract, selectedContract, onCancelEdit, loading }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(selectedContract ? { ...initialForm, ...selectedContract, fechaFin: selectedContract.fechaFin || '' } : initialForm);
    setError('');
  }, [selectedContract]);

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.idContrato || !form.fechaInicio || !form.tipoContrato || !form.empleado) return setError('Completa los campos obligatorios.');
    await onSaveContract(form);
    setForm(initialForm);
    setError('');
  };

  return (
    <section className="card form-card">
      <span className="eyebrow">{selectedContract ? 'Edicion' : 'Nuevo contrato'}</span>
      <h2>{selectedContract ? 'Editar contrato' : 'Crear contrato'}</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-row"><label htmlFor="idContrato">ID Contrato *</label><input id="idContrato" name="idContrato" value={form.idContrato} onChange={handleChange} placeholder="CT-003" /></div>
        <div className="form-row"><label htmlFor="empleado">Empleado *</label><input id="empleado" name="empleado" value={form.empleado} onChange={handleChange} placeholder="Nombre del empleado" /></div>
        <div className="two-columns"><div className="form-row"><label htmlFor="cargo">Cargo</label><input id="cargo" name="cargo" value={form.cargo} onChange={handleChange} placeholder="Analista" /></div><div className="form-row"><label htmlFor="salario">Salario</label><input id="salario" name="salario" value={form.salario} onChange={handleChange} placeholder="3000000" /></div></div>
        <div className="two-columns"><div className="form-row"><label htmlFor="fechaInicio">Fecha Inicio *</label><input id="fechaInicio" name="fechaInicio" type="date" value={form.fechaInicio} onChange={handleChange} /></div><div className="form-row"><label htmlFor="fechaFin">Fecha Fin</label><input id="fechaFin" name="fechaFin" type="date" value={form.fechaFin} onChange={handleChange} /></div></div>
        <div className="two-columns"><div className="form-row"><label htmlFor="tipoContrato">Tipo *</label><select id="tipoContrato" name="tipoContrato" value={form.tipoContrato} onChange={handleChange}><option value="">Seleccione...</option><option value="Indefinido">Indefinido</option><option value="Temporal">Temporal</option><option value="Prestacion de servicios">Prestacion de servicios</option><option value="Aprendizaje">Aprendizaje</option></select></div><div className="form-row"><label htmlFor="estado">Estado</label><select id="estado" name="estado" value={form.estado} onChange={handleChange}><option value="Activo">Activo</option><option value="Pendiente">Pendiente</option><option value="Finalizado">Finalizado</option></select></div></div>
        <button type="submit" disabled={loading}>{loading ? 'Guardando...' : selectedContract ? 'Actualizar contrato' : 'Guardar contrato'}</button>
        {selectedContract && <button className="ghost-btn" type="button" onClick={onCancelEdit}>Cancelar edicion</button>}
      </form>
    </section>
  );
}

export default ContractForm;
