---
nombre: Breach
dificultad: medium
resumen: El acceso a un recurso compartido y los permisos de SQL Server tenían alcances distintos.
temas: SMB, Kerberos, MSSQL
icono: assets/maquinas/htb/breach.webp
enlace: https://app.hackthebox.com/machines/Breach
formato: writeup
---

## Resumen y alcance

Empecé por un recurso compartido Windows y por los servicios disponibles en el entorno. La presencia de SQL Server me llevó a comprobar con qué identidad operaba ese servicio y qué acceso añadía.

## Hallazgo y evidencia

La evidencia tenía dos capas. En la primera registré **lo que permitía el recurso compartido** bajo un acceso limitado. En la segunda revisé **el contexto de la cuenta de SQL Server** y qué permisos tenía sobre el motor de datos. Guardar esos resultados por separado permitió explicar qué parte del riesgo correspondía a cada control.

## Impacto

El recurso compartido puede estar al alcance de un conjunto amplio de usuarios. Si la identidad de base de datos también tiene más permisos de los requeridos, la exposición puede alcanzar un servicio interno que debería evaluarse de forma independiente.

## Mitigación y verificación

Revisaría las cuentas que pueden leer y escribir en el recurso. Después compararía los permisos de la cuenta de SQL Server con las tareas que tiene asignadas. Haría una prueba permitida y otra fuera del rol para cada uno de los dos componentes.

## Aprendizaje

La evidencia del recurso compartido me ayudó a encontrar contexto. El permiso efectivo dentro de SQL Server fue lo que me permitió explicar el alcance.

## Referencias técnicas

- [Microsoft Learn · Permisos efectivos en SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/determining-effective-database-engine-permissions?view=sql-server-ver17)
- [Microsoft Learn · Seguridad y derechos de acceso a archivos](https://learn.microsoft.com/en-us/windows/win32/fileio/file-security-and-access-rights)
