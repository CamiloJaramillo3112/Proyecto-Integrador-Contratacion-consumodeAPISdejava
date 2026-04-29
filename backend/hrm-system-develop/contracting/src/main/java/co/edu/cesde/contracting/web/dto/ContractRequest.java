package co.edu.cesde.contracting.web.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record ContractRequest(
        @NotBlank String idContrato,
        @NotNull LocalDate fechaInicio,
        LocalDate fechaFin,
        @NotBlank String tipoContrato,
        @NotBlank String empleado,
        String cargo,
        String salario,
        String estado
) {}
