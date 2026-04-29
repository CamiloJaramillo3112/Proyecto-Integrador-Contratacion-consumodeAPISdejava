package co.edu.cesde.contracting.web;

import co.edu.cesde.contracting.domain.Employee;
import co.edu.cesde.contracting.service.EmployeeService;
import co.edu.cesde.contracting.web.dto.EmployeeRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    private final EmployeeService service;
    public EmployeeController(EmployeeService service) { this.service = service; }
    @GetMapping public List<Employee> findAll() { return service.findAll(); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Employee create(@Valid @RequestBody EmployeeRequest request) { return service.create(request); }
}
