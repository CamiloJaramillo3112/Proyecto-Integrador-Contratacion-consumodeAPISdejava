package co.edu.cesde.contracting.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity
@Table(name = "contracts")
public class Contract {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(unique = true)
    private String idContrato;

    @NotNull
    private LocalDate fechaInicio;

    private LocalDate fechaFin;

    @NotBlank
    private String tipoContrato;

    @NotBlank
    private String empleado;

    private String cargo;
    private String salario;
    private String estado;

    public Contract() {}

    public Contract(String idContrato, LocalDate fechaInicio, LocalDate fechaFin, String tipoContrato, String empleado, String cargo, String salario, String estado) {
        this.idContrato = idContrato;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.tipoContrato = tipoContrato;
        this.empleado = empleado;
        this.cargo = cargo;
        this.salario = salario;
        this.estado = estado;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getIdContrato() { return idContrato; }
    public void setIdContrato(String idContrato) { this.idContrato = idContrato; }
    public LocalDate getFechaInicio() { return fechaInicio; }
    public void setFechaInicio(LocalDate fechaInicio) { this.fechaInicio = fechaInicio; }
    public LocalDate getFechaFin() { return fechaFin; }
    public void setFechaFin(LocalDate fechaFin) { this.fechaFin = fechaFin; }
    public String getTipoContrato() { return tipoContrato; }
    public void setTipoContrato(String tipoContrato) { this.tipoContrato = tipoContrato; }
    public String getEmpleado() { return empleado; }
    public void setEmpleado(String empleado) { this.empleado = empleado; }
    public String getCargo() { return cargo; }
    public void setCargo(String cargo) { this.cargo = cargo; }
    public String getSalario() { return salario; }
    public void setSalario(String salario) { this.salario = salario; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}
