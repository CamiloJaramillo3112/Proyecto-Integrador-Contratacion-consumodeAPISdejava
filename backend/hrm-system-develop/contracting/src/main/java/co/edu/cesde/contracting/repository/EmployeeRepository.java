package co.edu.cesde.contracting.repository;

import co.edu.cesde.contracting.domain.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    boolean existsByDocumento(String documento);
}
