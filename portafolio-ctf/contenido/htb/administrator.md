---
nombre: Administrator
dificultad: medium
resumen: Las cuentas del laboratorio tenían permisos que se acumulaban a través de otras identidades.
temas: Active Directory, ACL, Grupos
icono: assets/maquinas/htb/administrator.webp
enlace: https://app.hackthebox.com/machines/Administrator
formato: writeup
---

## Resumen y alcance

Revisé recursos compartidos, cuentas y operaciones de respaldo. A medida que cambiaba la identidad con la que observaba el sistema, registré qué acceso seguía disponible y qué aparecía solo bajo el nuevo contexto.

## Hallazgo y evidencia

Encontré **relaciones de control entre cuentas y objetos de Active Directory**. Organicé cada observación con una cuenta de origen, un permiso y un objeto de destino. Así distinguí un derecho sobre un archivo de un permiso para intervenir sobre otra identidad. Al mirar esas relaciones juntas, se veía un alcance que los permisos individuales no explicaban.

## Impacto

Un permiso pequeño sobre la primera cuenta de una cadena puede acabar afectando a objetos privilegiados que quedan lejos de la tarea inicial.

## Mitigación y verificación

Revisaría primero las cuentas con autoridad sobre otras identidades. Tras quitar delegaciones innecesarias, compararía los permisos efectivos que conserva cada rol, incluidos los que llegan por grupos anidados.

## Aprendizaje

Para explicar el caso en una entrevista, empezaría dibujando qué cuenta tiene autoridad sobre cuál. El inventario de servicios puede esperar.

## Referencias técnicas

- [Microsoft Learn · Seguridad y mínimo privilegio en Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)
- [Microsoft Learn · Alcance del derecho de copia de seguridad](https://learn.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/back-up-files-and-directories)
