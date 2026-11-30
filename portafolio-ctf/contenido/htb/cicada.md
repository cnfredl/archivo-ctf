---
nombre: Cicada
dificultad: easy
resumen: El derecho de respaldo ampliaba el acceso a archivos más allá de los permisos habituales.
temas: Active Directory, Contraseñas, Respaldos
icono: assets/maquinas/htb/cicada.webp
enlace: https://app.hackthebox.com/machines/Cicada
formato: writeup
---

## Resumen y alcance

La revisión empezó en los recursos compartidos. Ordené los resultados por cuenta para ver qué información era accesible de forma ordinaria y en qué momento cambiaba el alcance de lo que podía leer.

## Hallazgo y evidencia

La diferencia importante apareció al revisar el **derecho de copia de seguridad**. Los permisos asignados a cada archivo explicaban la lectura ordinaria. El derecho de respaldo explicaba por qué una cuenta podía acceder a datos fuera de ese conjunto para tareas de copia. Esa distinción dio sentido a los resultados de archivos que había registrado.

## Impacto

Un rol que necesita copiar datos puede quedar expuesto a mucha más información que la que utiliza en una jornada normal. Si se asigna el derecho a una cuenta de uso corriente, se amplía el alcance de un incidente en esa cuenta.

## Mitigación y verificación

Concedería ese derecho a una cuenta dedicada al respaldo. Probaría una copia y una restauración con archivos ficticios, y comprobaría con una cuenta ordinaria que queda fuera de esa capacidad. Revisaría también si los eventos esperados se registran.

## Aprendizaje

Esta máquina me enseñó a leer a la vez los permisos de un archivo y los derechos del rol que lo abre.

## Referencias técnicas

- [Microsoft Learn · Alcance del derecho de copia de seguridad](https://learn.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/back-up-files-and-directories)
- [Microsoft Learn · Seguridad y derechos de acceso a archivos](https://learn.microsoft.com/en-us/windows/win32/fileio/file-security-and-access-rights)
