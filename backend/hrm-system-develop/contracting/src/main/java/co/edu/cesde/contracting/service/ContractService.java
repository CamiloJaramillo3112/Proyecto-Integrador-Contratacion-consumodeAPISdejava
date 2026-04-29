package co.edu.cesde.contracting.service;

import co.edu.cesde.contracting.domain.Contract;
import co.edu.cesde.contracting.repository.ContractRepository;
import co.edu.cesde.contracting.web.dto.ContractRequest;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ContractService {
    private final ContractRepository repository;
    public ContractService(ContractRepository repository) { this.repository = repository; }
    public List<Contract> findAll() {
        return repository.findAll().stream().sorted((a, b) -> b.getId().compareTo(a.getId())).toList();
    }
    public Contract create(ContractRequest request) {
        if (repository.existsByIdContrato(request.idContrato())) throw new IllegalArgumentException("Ya existe un contrato con ese ID.");
        return repository.save(new Contract(request.idContrato(), request.fechaInicio(), request.fechaFin(), request.tipoContrato(), request.empleado(), request.cargo(), request.salario(), defaultState(request.estado())));
    }
    public Contract update(Long id, ContractRequest request) {
        Contract contract = repository.findById(id).orElseThrow(() -> new IllegalArgumentException("Contrato no encontrado."));
        repository.findByIdContrato(request.idContrato()).filter(existing -> !existing.getId().equals(id)).ifPresent(existing -> { throw new IllegalArgumentException("Ya existe un contrato con ese ID."); });
        contract.setIdContrato(request.idContrato()); contract.setFechaInicio(request.fechaInicio()); contract.setFechaFin(request.fechaFin()); contract.setTipoContrato(request.tipoContrato()); contract.setEmpleado(request.empleado()); contract.setCargo(request.cargo()); contract.setSalario(request.salario()); contract.setEstado(defaultState(request.estado()));
        return repository.save(contract);
    }
    public void delete(Long id) {
        if (!repository.existsById(id)) throw new IllegalArgumentException("Contrato no encontrado.");
        repository.deleteById(id);
    }
    private String defaultState(String estado) { return estado == null || estado.isBlank() ? "Activo" : estado; }
}
