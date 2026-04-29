package co.edu.cesde.contracting.config;

import co.edu.cesde.contracting.domain.AppUser;
import co.edu.cesde.contracting.domain.Contract;
import co.edu.cesde.contracting.domain.Employee;
import co.edu.cesde.contracting.repository.AppUserRepository;
import co.edu.cesde.contracting.repository.ContractRepository;
import co.edu.cesde.contracting.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDate;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedData(AppUserRepository users, EmployeeRepository employees, ContractRepository contracts) {
        return args -> {
            if (users.count() == 0) users.save(new AppUser("Usuario Demo", "CC", "123456789", 25));
            if (employees.count() == 0) {
                employees.save(new Employee("Empleado Demo", "100000001", "Analista de RRHH", "Talento Humano", "empleado.demo@empresa.com", "Activo"));
                employees.save(new Employee("Ana Perez", "100000002", "Desarrolladora Frontend", "Tecnologia", "ana.perez@empresa.com", "Activo"));
                employees.save(new Employee("Carlos Gomez", "100000003", "Coordinador de Seleccion", "Contratacion", "carlos.gomez@empresa.com", "Activo"));
            }
            if (contracts.count() == 0) {
                contracts.save(new Contract("CT-001", LocalDate.of(2026, 3, 14), LocalDate.of(2026, 12, 31), "Temporal", "Empleado Demo", "Analista de RRHH", "2500000", "Activo"));
                contracts.save(new Contract("CT-002", LocalDate.of(2026, 4, 1), null, "Indefinido", "Ana Perez", "Desarrolladora Frontend", "4200000", "Activo"));
            }
        };
    }
}
