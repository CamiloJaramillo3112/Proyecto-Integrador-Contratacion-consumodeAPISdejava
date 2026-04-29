package co.edu.cesde.contracting.web;

import co.edu.cesde.contracting.domain.AppUser;
import co.edu.cesde.contracting.service.UserService;
import co.edu.cesde.contracting.web.dto.LoginRequest;
import co.edu.cesde.contracting.web.dto.UserRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService service;
    public UserController(UserService service) { this.service = service; }
    @GetMapping public List<AppUser> findAll() { return service.findAll(); }
    @PostMapping("/register") @ResponseStatus(HttpStatus.CREATED) public AppUser register(@Valid @RequestBody UserRequest request) { return service.register(request); }
    @PostMapping("/login") public AppUser login(@Valid @RequestBody LoginRequest request) { return service.login(request.documento()); }
}
