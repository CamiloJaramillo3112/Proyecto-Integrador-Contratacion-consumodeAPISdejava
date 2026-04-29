import ContractCard from './ContractCard.jsx';

function ContractList({ contracts, onEdit, onDelete, loading }) {
  return (
    <section className="card list-card">
      <div className="section-title">
        <div><span className="eyebrow">Contratacion</span><h2>Contratos registrados</h2></div>
        <strong>{contracts.length} registros</strong>
      </div>
      {loading ? <p>Cargando contratos...</p> : contracts.length === 0 ? <p>No hay contratos registrados.</p> : (
        <div className="contracts-list">
          {contracts.map((contract) => <ContractCard key={contract.id} contract={contract} onEdit={onEdit} onDelete={onDelete} />)}
        </div>
      )}
    </section>
  );
}

export default ContractList;
