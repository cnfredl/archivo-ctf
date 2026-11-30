---
nombre: Escape
dificultad: medium
resumen: Un documento compartido orientó la revisión hacia SQL Server y sus datos de operación.
temas: MSSQL, Active Directory, AD CS
icono: assets/maquinas/htb/escape.webp
enlace: https://app.hackthebox.com/machines/Escape
formato: writeup
---

## Resumen y alcance

Encontré documentación de un servicio interno al revisar un recurso compartido. Esa primera observación me dio una razón para pasar de la enumeración de archivos a SQL Server.

## Hallazgo y evidencia

La documentación incluía **material de acceso al servicio de datos**. Más adelante, lo observado en registros operativos me llevó a revisar otros contextos de identidad, entre ellos los certificados. Clasifiqué las pruebas por aquello que demostraban, desde la lectura de un documento hasta el alcance de SQL Server y los permisos de emisión de certificados.

## Impacto

Un archivo interno deja de ser un problema solo de lectura si contiene información para acceder a otro servicio. El alcance crece cuando la identidad que aparece después también puede intervenir en el directorio o en la autenticación por certificados.

## Mitigación y verificación

Movería el material de acceso a un almacén de secretos y restringiría la lectura de los registros. Comprobaría los permisos con una cuenta que deba usar solo el recurso compartido y revisaría aparte los roles de SQL Server y de inscripción de certificados.

## Aprendizaje

Lo que conectaba el caso era la información que cruzaba de un servicio a otro. Presentarla por separado me permitió decir qué control fallaba en cada punto.

## Referencias técnicas

- [Microsoft Learn · Permisos efectivos en SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/determining-effective-database-engine-permissions?view=sql-server-ver17)
- [Microsoft Learn · Administración y validación de plantillas de certificados](https://learn.microsoft.com/windows-server/identity/ad-cs/manage-certificate-templates)
