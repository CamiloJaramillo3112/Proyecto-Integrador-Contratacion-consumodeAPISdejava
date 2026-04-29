package co.edu.cesde.contracting.service;

import co.edu.cesde.contracting.domain.AppUser;
import co.edu.cesde.contracting.repository.AppUserRepository;
import co.edu.cesde.contracting.web.dto.UserRequest;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {
    private final AppUserRepository repository;
    public UserService(AppUserRepository repository) { this.repository = repository; }
    public List<AppUser> findAll() { return repository.findAll(); }
    public AppUser register(UserRequest request) {
        if (repository.existsByDocumento(request.documento())) throw new IllegalArgumentException("Ya existe un usuario con ese documento.");
        return repository.save(new AppUser(request.nombres(), request.tipoDocumento(), request.documento(), request.edad()));
    }
    public AppUser login(String documento) {
        return repository.findByDocumento(documento).orElseThrow(() -> new IllegalArgumentException("Documento no registrado."));
    }
}
