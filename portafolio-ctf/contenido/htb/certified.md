---
nombre: Certified
dificultad: medium
resumen: La inscripción y la administración de certificados dependían de permisos diferentes.
temas: AD CS, Certificados, Active Directory
icono: assets/maquinas/htb/certified.webp
enlace: https://app.hackthebox.com/machines/Certified
formato: writeup
---

## Resumen y alcance

Después de reconocer el dominio, revisé los servicios de certificados de Active Directory. En vez de quedarme con el inventario de plantillas, quise entender qué cuenta podía pedir un certificado y qué rol controlaba su emisión.

## Hallazgo y evidencia

Las observaciones de certificados mostraron que **la posibilidad de inscribirse y la autoridad para modificar una plantilla o intervenir en la emisión se conceden por separado**. Registré esas relaciones junto con los permisos de las cuentas del laboratorio. La diferencia es importante porque una plantilla puede ser visible para una cuenta que no debería tener autoridad sobre sus reglas.

## Impacto

La autoridad certificadora emite material que otros servicios aceptan como prueba de identidad. Un permiso que amplía el alcance de la emisión puede cambiar en qué identidades confía el dominio.

## Mitigación y verificación

Revisaría los permisos de inscripción y administración por separado. Probaría una solicitud con una identidad autorizada y otra de bajo privilegio. Comprobaría también qué roles pueden cambiar la plantilla y qué queda registrado en la autoridad certificadora.

## Aprendizaje

En AD CS reviso por separado quién puede pedir un certificado y quién puede cambiar las condiciones de esa solicitud.

## Referencias técnicas

- [Microsoft Learn · Administración y validación de plantillas de certificados](https://learn.microsoft.com/windows-server/identity/ad-cs/manage-certificate-templates)
- [Microsoft Learn · Seguridad y mínimo privilegio en Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)
