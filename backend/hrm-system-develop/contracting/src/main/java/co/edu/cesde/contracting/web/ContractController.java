package co.edu.cesde.contracting.web;

import co.edu.cesde.contracting.domain.Contract;
import co.edu.cesde.contracting.service.ContractService;
import co.edu.cesde.contracting.web.dto.ContractRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/contracts")
public class ContractController {
    private final ContractService service;
    public ContractController(ContractService service) { this.service = service; }
    @GetMapping public List<Contract> findAll() { return service.findAll(); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Contract create(@Valid @RequestBody ContractRequest request) { return service.create(request); }
    @PutMapping("/{id}") public Contract update(@PathVariable Long id, @Valid @RequestBody ContractRequest request) { return service.update(id, request); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { service.delete(id); }
}
