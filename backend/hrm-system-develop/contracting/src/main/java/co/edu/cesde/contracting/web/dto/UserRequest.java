package co.edu.cesde.contracting.web.dto;

import jakarta.validation.constraints.NotBlank;

public record UserRequest(
        @NotBlank String nombres,
        @NotBlank String tipoDocumento,
        @NotBlank String documento,
        Integer edad
) {}
