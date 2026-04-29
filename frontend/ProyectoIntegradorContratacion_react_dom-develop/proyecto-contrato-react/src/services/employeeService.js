import { apiRequest } from './api.js';

const defaultEmployees = [
  { id: 1, nombres: 'Empleado Demo', documento: '100000001', cargo: 'Analista de RRHH', area: 'Talento Humano', email: 'empleado.demo@empresa.com', estado: 'Activo' },
  { id: 2, nombres: 'Ana Perez', documento: '100000002', cargo: 'Desarrolladora Frontend', area: 'Tecnologia', email: 'ana.perez@empresa.com', estado: 'Activo' },
  { id: 3, nombres: 'Carlos Gomez', documento: '100000003', cargo: 'Coordinador de Seleccion', area: 'Contratacion', email: 'carlos.gomez@empresa.com', estado: 'Activo' }
];

export async function getEmployees() {
  try { return await apiRequest('/employees'); } catch { return defaultEmployees; }
}
