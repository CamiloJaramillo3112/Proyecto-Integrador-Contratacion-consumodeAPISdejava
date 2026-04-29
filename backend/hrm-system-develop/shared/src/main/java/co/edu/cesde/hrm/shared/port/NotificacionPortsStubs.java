package co.edu.cesde.hrm.shared.port;

import co.edu.cesde.hrm.shared.dto.EmpleadoActivoDTO;

/**
 * Puertos de notificación de E4 hacia otros módulos.
 *
 * Se dejan como interfaces públicas anidadas para poder importarlas con:
 * import co.edu.cesde.hrm.shared.port.NotificacionPorts.*;
 */
public interface NotificacionPortsStubs {

    interface NominaNotifPort {
        void notificarNuevoEmpleado(EmpleadoActivoDTO empleado);
    }

    interface FormacionNotifPort {
        void notificarEmpleadoActivo(EmpleadoActivoDTO empleado);
    }

    interface RetencionNotifPort {
        void notificarEmpleadoActivo(EmpleadoActivoDTO empleado);
    }

    interface EvaluacionNotifPort {
        void notificarEmpleadoActivo(EmpleadoActivoDTO empleado);
    }
}