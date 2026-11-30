---
nombre: Support
dificultad: easy
resumen: Los permisos sobre un objeto de directorio podían cambiar la delegación asociada a un equipo.
temas: Active Directory, ACL, Delegación
icono: assets/maquinas/htb/support.webp
enlace: https://app.hackthebox.com/machines/Support
formato: writeup
---

## Resumen y alcance

Después de revisar los archivos del laboratorio, me concentré en el alcance de la cuenta de soporte. Quería entender a qué objetos tenía acceso y qué efecto tendría que pudiera cambiar uno de ellos.

## Hallazgo y evidencia

La evidencia del directorio mostró permisos de escritura sobre **un objeto relacionado con un equipo**. Revisé la delegación como una segunda pieza. El permiso sobre el objeto explicaba quién podía cambiar su configuración. La delegación explicaba con qué autoridad podía actuar después una identidad ante un servicio.

## Impacto

Si un rol de soporte puede modificar la delegación de un equipo fuera de sus funciones, un permiso de administración sobre un objeto termina influyendo en quién tiene acceso a sus servicios.

## Mitigación y verificación

Revisaría juntos los permisos de escritura del objeto y la configuración de delegación. Con una cuenta de prueba confirmaría que soporte puede mantener sus equipos asignados, y que el acceso sobre equipos ajenos queda fuera de la delegación.

## Aprendizaje

Al revisar una delegación compruebo quién puede cambiarla, a qué identidad autoriza y qué servicio termina confiando en ella.

## Referencias técnicas

- [Microsoft Learn · Delegación y reducción de la superficie de Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/reducing-the-active-directory-attack-surface)
- [Microsoft Learn · Seguridad y mínimo privilegio en Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)
