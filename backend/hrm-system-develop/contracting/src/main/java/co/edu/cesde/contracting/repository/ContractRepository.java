package co.edu.cesde.contracting.repository;

import co.edu.cesde.contracting.domain.Contract;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ContractRepository extends JpaRepository<Contract, Long> {
    Optional<Contract> findByIdContrato(String idContrato);
    boolean existsByIdContrato(String idContrato);
}
