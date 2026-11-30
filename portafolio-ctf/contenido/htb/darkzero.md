---
nombre: Darkzero
dificultad: hard
resumen: Un servidor SQL vinculado hacía que las operaciones se evaluaran en otro dominio.
temas: Active Directory, MSSQL, Kerberos
icono: assets/maquinas/htb/darkzero.webp
enlace: https://app.hackthebox.com/machines/DarkZero
formato: writeup
---

## Resumen y alcance

Encontré servicios SQL en un laboratorio con más de un dominio. Mientras revisaba los permisos de la instancia local, apareció un enlace a otro servidor. Eso cambió la pregunta de quién podía operar en el primer servidor a con qué autoridad se atendía una operación remota.

## Hallazgo y evidencia

La evidencia principal fue **el enlace entre servidores SQL y el contexto de permisos que aparecía al pasar al destino**. Contrasté lo que podía observar en la instancia inicial con los resultados del servidor vinculado. Luego ubiqué ambos servidores en la relación de confianza entre dominios. Las observaciones de delegación me sirvieron para interpretar esa frontera, además de la evidencia que ya tenía del motor de datos.

## Impacto

Un enlace SQL permite que una operación se evalúe en el servidor remoto con un contexto distinto. Si ese contexto tiene más permisos de los requeridos, una cuenta limitada en el origen puede afectar recursos de otro dominio.

## Mitigación y verificación

Auditaría los enlaces y confirmaría qué identidad utiliza cada servidor remoto. Tras acotar esos permisos, usaría una consulta aprobada como control y comprobaría que el destino deniega y registra operaciones fuera de ese ámbito.

## Aprendizaje

Cuando un servicio llama a otro, ahora pregunto quién ejecuta la operación en el destino y qué autoridad tiene allí.

## Referencias técnicas

- [Microsoft Learn · Contexto de seguridad en servidores SQL vinculados](https://learn.microsoft.com/en-us/sql/relational-databases/linked-servers/create-linked-servers-sql-server-database-engine?view=sql-server-ver17)
- [Microsoft Learn · Permisos efectivos en SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/determining-effective-database-engine-permissions?view=sql-server-ver17)
