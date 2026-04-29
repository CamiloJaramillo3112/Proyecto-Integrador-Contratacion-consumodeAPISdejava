import { useEffect, useState } from 'react';
import { getEmployees } from '../services/employeeService.js';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEmployees().then((data) => setEmployees(data)).finally(() => setLoading(false));
  }, []);

  return (
    <main className="page">
      <section className="card">
        <div className="section-title"><div><span className="eyebrow">Equipo</span><h1>Empleados</h1></div><strong>{employees.length} activos</strong></div>
        {loading ? <p>Cargando empleados...</p> : <div className="employees-grid">
          {employees.map((employee) => (
            <article className="employee-card" key={employee.id}>
              <span className="status activo">{employee.estado || 'Activo'}</span>
              <h3>{employee.nombres}</h3>
              <p>Documento: {employee.documento}</p>
              <p>Cargo: {employee.cargo}</p>
              <p>Area: {employee.area || 'Sin area'}</p>
              <p>{employee.email}</p>
            </article>
          ))}
        </div>}
      </section>
    </main>
  );
}

export default Employees;
