import { apiRequest } from './api.js';

const CONTRACTS_KEY = 'contracts';
const defaultContracts = [
  { id: 1, idContrato: 'CT-001', fechaInicio: '2026-03-14', fechaFin: '2026-12-31', tipoContrato: 'Temporal', empleado: 'Empleado Demo', cargo: 'Analista de RRHH', salario: '2500000', estado: 'Activo' },
  { id: 2, idContrato: 'CT-002', fechaInicio: '2026-04-01', fechaFin: '', tipoContrato: 'Indefinido', empleado: 'Ana Perez', cargo: 'Desarrolladora Frontend', salario: '4200000', estado: 'Activo' }
];

function getLocalContracts() {
  const stored = localStorage.getItem(CONTRACTS_KEY);
  if (!stored) {
    localStorage.setItem(CONTRACTS_KEY, JSON.stringify(defaultContracts));
    return defaultContracts;
  }
  return JSON.parse(stored);
}

function saveLocalContracts(contracts) {
  localStorage.setItem(CONTRACTS_KEY, JSON.stringify(contracts));
}

export async function getContracts() {
  try { return await apiRequest('/contracts'); } catch { return getLocalContracts(); }
}

function normalizeContract(contract) {
  return { ...contract, fechaFin: contract.fechaFin || null };
}

export async function createContract(contract) {
  const payload = normalizeContract(contract);
  try { return await apiRequest('/contracts', { method: 'POST', body: JSON.stringify(payload) }); }
  catch {
    const newContract = { ...contract, id: Date.now(), estado: contract.estado || 'Activo' };
    const updated = [newContract, ...getLocalContracts()];
    saveLocalContracts(updated);
    return newContract;
  }
}

export async function updateContract(id, contract) {
  const payload = normalizeContract(contract);
  try { return await apiRequest(`/contracts/${id}`, { method: 'PUT', body: JSON.stringify(payload) }); }
  catch {
    const updated = getLocalContracts().map((item) => item.id === id ? { ...contract, id } : item);
    saveLocalContracts(updated);
    return { ...contract, id };
  }
}

export async function deleteContract(id) {
  try { await apiRequest(`/contracts/${id}`, { method: 'DELETE' }); }
  catch { saveLocalContracts(getLocalContracts().filter((item) => item.id !== id)); }
}
