package co.edu.cesde.contracting.web.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(@NotBlank String documento) {}
