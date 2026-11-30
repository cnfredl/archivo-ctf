---
nombre: Timelapse
dificultad: easy
resumen: Un respaldo expuso material de certificados y la revisión de LAPS reveló otra frontera de acceso.
temas: Certificados, WinRM, LAPS
icono: assets/maquinas/htb/timelapse.webp
enlace: https://app.hackthebox.com/machines/Timelapse
formato: writeup
---

## Resumen y alcance

Empecé por los recursos compartidos de Windows. Un respaldo me llevó a revisar material de certificados. Más adelante examiné los permisos de lectura de las contraseñas locales administradas por LAPS.

## Hallazgo y evidencia

Registré dos observaciones diferentes. Encontré **material de autenticación por certificado en archivos de respaldo**, así que importaba quién podía leerlos. En LAPS, la pregunta era qué cuenta podía consultar contraseñas locales de los equipos administrados. El respaldo correspondía al acceso a una copia de material sensible. LAPS correspondía a derechos de lectura en el directorio.

## Impacto

Exponer una copia de material de autenticación puede afectar la identidad que representa. Permitir que un rol consulte contraseñas de LAPS fuera de su ámbito puede trasladar el riesgo a las cuentas de administrador local de otros equipos.

## Mitigación y verificación

Protegería el respaldo como material de autenticación y revisaría los lectores de LAPS por separado. Validaría que los equipos siguen rotando sus contraseñas y que un rol autorizado puede consultar solo las que le corresponden.

## Aprendizaje

Pude explicar el caso con claridad al presentar por separado la custodia de certificados y la delegación de lectura en LAPS.

## Referencias técnicas

- [Microsoft Learn · Arquitectura y controles de Windows LAPS](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-concepts-overview)
- [Microsoft Learn · Administración y validación de plantillas de certificados](https://learn.microsoft.com/windows-server/identity/ad-cs/manage-certificate-templates)
