function money(value) {
  if (!value) return 'Sin salario';
  const number = Number(value);
  if (Number.isNaN(number)) return value;
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(number);
}

function ContractCard({ contract, onEdit, onDelete }) {
  return (
    <article className="contract-item">
      <div className="contract-main">
        <span className="badge">{contract.tipoContrato}</span>
        <h3>{contract.idContrato}</h3>
        <p className="employee-name">{contract.empleado}</p>
        <p>{contract.cargo || 'Cargo no asignado'} · {money(contract.salario)}</p>
      </div>
      <div className="contract-meta">
        <span className={`status ${contract.estado?.toLowerCase() || 'activo'}`}>{contract.estado || 'Activo'}</span>
        <p className="dates">Inicio: {contract.fechaInicio}</p>
        <p className="dates">Fin: {contract.fechaFin || 'Sin fecha'}</p>
        <div className="card-actions">
          <button className="ghost-btn" type="button" onClick={() => onEdit(contract)}>Editar</button>
          <button className="danger-btn" type="button" onClick={() => onDelete(contract.id)}>Eliminar</button>
        </div>
      </div>
    </article>
  );
}

export default ContractCard;
