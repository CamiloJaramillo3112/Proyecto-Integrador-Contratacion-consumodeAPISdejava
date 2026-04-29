package co.edu.cesde.contracting.web.dto;

import jakarta.validation.constraints.NotBlank;

public record EmployeeRequest(
        @NotBlank String nombres,
        @NotBlank String documento,
        @NotBlank String cargo,
        String area,
        String email,
        String estado
) {}
