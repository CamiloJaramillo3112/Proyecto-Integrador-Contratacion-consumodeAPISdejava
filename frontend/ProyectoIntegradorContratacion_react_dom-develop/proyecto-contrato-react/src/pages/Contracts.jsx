import { useEffect, useMemo, useState } from 'react';
import ContractForm from '../components/ContractForm.jsx';
import ContractList from '../components/ContractList.jsx';
import { createContract, deleteContract, getContracts, updateContract } from '../services/contractService.js';

function Contracts() {
  const [contracts, setContracts] = useState([]);
  const [selectedContract, setSelectedContract] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const loadContracts = async () => {
    setLoading(true);
    setContracts(await getContracts());
    setLoading(false);
  };

  useEffect(() => { loadContracts(); }, []);

  const filteredContracts = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return contracts;
    return contracts.filter((contract) => [contract.idContrato, contract.empleado, contract.tipoContrato, contract.cargo, contract.estado].filter(Boolean).join(' ').toLowerCase().includes(term));
  }, [contracts, search]);

  const handleSaveContract = async (contract) => {
    setSaving(true);
    try {
      if (selectedContract) {
        const updated = await updateContract(selectedContract.id, contract);
        setContracts((items) => items.map((item) => item.id === selectedContract.id ? updated : item));
        setNotice('Contrato actualizado correctamente.');
      } else {
        const created = await createContract(contract);
        setContracts((items) => [created, ...items]);
        setNotice('Contrato creado correctamente.');
      }
      setSelectedContract(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteContract = async (id) => {
    await deleteContract(id);
    setContracts((items) => items.filter((item) => item.id !== id));
    if (selectedContract?.id === id) setSelectedContract(null);
    setNotice('Contrato eliminado.');
  };

  return (
    <main className="page">
      <section className="dashboard-hero">
        <div><span className="eyebrow">API Backend + React</span><h1>Panel de contratacion</h1><p>Gestiona contratos, empleados y usuarios desde una interfaz conectada al backend Spring Boot.</p></div>
        <input className="search-input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar contrato, empleado, cargo..." />
      </section>
      {notice && <p className="success" onClick={() => setNotice('')}>{notice}</p>}
      <section className="dashboard-grid">
        <ContractForm onSaveContract={handleSaveContract} selectedContract={selectedContract} onCancelEdit={() => setSelectedContract(null)} loading={saving} />
        <ContractList contracts={filteredContracts} onEdit={setSelectedContract} onDelete={handleDeleteContract} loading={loading} />
      </section>
    </main>
  );
}

export default Contracts;
