---
nombre: Escapetwo
dificultad: easy
resumen: La revisión pasó de hojas de cálculo en un recurso compartido a permisos SQL y de certificados.
temas: MSSQL, ACL, AD CS
icono: assets/maquinas/htb/escapetwo.webp
enlace: https://app.hackthebox.com/machines/EscapeTwo
formato: writeup
---

## Resumen y alcance

Al revisar los recursos compartidos encontré hojas de cálculo con información útil para identificar el contexto de SQL Server. Desde ese punto seguí los permisos de la cuenta tanto en el servicio de datos como en el dominio.

## Hallazgo y evidencia

Registré **información sensible en archivos compartidos**. Por separado anoté el contexto de acceso en SQL Server y los permisos sobre objetos del directorio y certificados. Comparar esas capas me permitió describir qué resultado correspondía a un rol de base de datos y qué resultado dependía de una autorización en Active Directory.

## Impacto

La cuenta que aparece en un archivo puede conectarse con más componentes de los que sugiere su función inicial. Cada autorización extra amplía lo que hay que revisar si ese material queda expuesto.

## Mitigación y verificación

Restringiría los archivos de trabajo. Después usaría la misma identidad para comprobar los permisos en SQL Server, en un objeto del directorio y al solicitar un certificado. Registraría el acceso esperado en cada capa.

## Aprendizaje

La mejor forma que encontré de distinguir este caso de Escape fue explicar qué permiso correspondía al archivo, cuál al motor SQL y cuál al directorio.

## Referencias técnicas

- [Microsoft Learn · Permisos efectivos en SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/determining-effective-database-engine-permissions?view=sql-server-ver17)
- [Microsoft Learn · Administración y validación de plantillas de certificados](https://learn.microsoft.com/windows-server/identity/ad-cs/manage-certificate-templates)
