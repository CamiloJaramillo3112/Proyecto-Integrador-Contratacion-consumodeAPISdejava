package co.edu.cesde.contracting.repository;

import co.edu.cesde.contracting.domain.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByDocumento(String documento);
    boolean existsByDocumento(String documento);
}
