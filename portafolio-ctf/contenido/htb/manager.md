---
nombre: Manager
dificultad: medium
resumen: La autoridad de certificados y el motor SQL asignaban permisos a roles diferentes.
temas: Active Directory, MSSQL, AD CS
icono: assets/maquinas/htb/manager.webp
enlace: https://app.hackthebox.com/machines/Manager
formato: writeup
---

## Resumen y alcance

Encontré servicios de directorio, SQL Server y una autoridad certificadora. Después de revisar cuentas y archivos, me concentré en quién podía administrar cada servicio y con qué alcance.

## Hallazgo y evidencia

En la parte de certificados comprobé **qué roles intervenían en la administración de la autoridad y en el flujo de emisión**. Los permisos visibles en SQL Server y en los archivos me habían dado contexto de las cuentas. El hallazgo de certificados necesitaba su propia evidencia, porque concedía un tipo de autoridad distinto al acceso de datos.

## Impacto

Cuando un rol operativo tiene permisos de emisión o aprobación que exceden su función, puede cambiar qué identidades acepta un sistema como confiables.

## Mitigación y verificación

Separaría la operación de SQL Server, la administración de la autoridad y la participación en la emisión en la matriz de permisos. Las validaría con identidades distintas y registraría quién puede realizar cada operación.

## Aprendizaje

Esta máquina me ayudó a ponerle nombre a cada tipo de autoridad. Decir que una cuenta «tiene acceso» oculta diferencias que importan para corregirlo.

## Referencias técnicas

- [Microsoft Learn · Administración y validación de plantillas de certificados](https://learn.microsoft.com/windows-server/identity/ad-cs/manage-certificate-templates)
- [Microsoft Learn · Permisos efectivos en SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/determining-effective-database-engine-permissions?view=sql-server-ver17)
