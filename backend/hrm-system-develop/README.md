# HRM System - Backend

Proyecto Spring Boot modular. Para este proyecto se completo el modulo `contracting` con API REST funcional, CORS, validaciones, base H2 en memoria y datos iniciales.

## Ejecutar modulo contracting

```bash
chmod +x contracting/mvnw
./contracting/mvnw -f pom.xml -pl contracting -am spring-boot:run
```

API: `http://localhost:8080/api`

H2 Console: `http://localhost:8080/h2-console`
JDBC URL: `jdbc:h2:mem:contractingdb`
Usuario: `sa`
Password: vacio
