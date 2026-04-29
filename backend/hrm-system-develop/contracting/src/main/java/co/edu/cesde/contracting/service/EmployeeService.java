package co.edu.cesde.contracting.service;

import co.edu.cesde.contracting.domain.Employee;
import co.edu.cesde.contracting.repository.EmployeeRepository;
import co.edu.cesde.contracting.web.dto.EmployeeRequest;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EmployeeService {
    private final EmployeeRepository repository;
    public EmployeeService(EmployeeRepository repository) { this.repository = repository; }
    public List<Employee> findAll() {
        return repository.findAll().stream().sorted((a, b) -> a.getNombres().compareToIgnoreCase(b.getNombres())).toList();
    }
    public Employee create(EmployeeRequest request) {
        if (repository.existsByDocumento(request.documento())) throw new IllegalArgumentException("Ya existe un empleado con ese documento.");
        return repository.save(new Employee(request.nombres(), request.documento(), request.cargo(), request.area(), request.email(), defaultState(request.estado())));
    }
    private String defaultState(String estado) { return estado == null || estado.isBlank() ? "Activo" : estado; }
}
