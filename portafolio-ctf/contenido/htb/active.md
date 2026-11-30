---
nombre: Active
dificultad: easy
resumen: Directivas de grupo y cuentas de servicio con Kerberos.
temas: Active Directory, Kerberos, GPO
icono: assets/maquinas/htb/active.webp
enlace: https://app.hackthebox.com/machines/Active
formato: writeup
---

## Resumen y alcance

Incluí Active al principio de mi ruta de Active Directory. Me sirvió para estudiar dos preguntas sobre credenciales de dominio. La primera es cómo se comparte información mediante directivas de grupo. La segunda es qué pasa cuando una cuenta de servicio con Kerberos usa una contraseña débil.

## Hallazgo y evidencia

El caso reúne **credenciales guardadas en preferencias de directiva de grupo** y **una cuenta de servicio con una contraseña débil**. La primera condición importa por quién puede leer los archivos de configuración. La segunda, por la protección de la cuenta que usa el servicio y por los permisos que esa cuenta conserva en el dominio.

## Impacto

Una directiva puede distribuir material sensible a más equipos o cuentas de los que lo necesitan. Si una identidad de servicio también tiene una contraseña débil, los permisos de esa cuenta determinan qué recursos quedarían al alcance si se pierde el control de la identidad.

## Mitigación y verificación

Retiraría las credenciales de las preferencias de directiva y rotaría las contraseñas que hayan quedado expuestas. Para las cuentas de servicio, revisaría si pueden usar una identidad administrada con rotación automática y permisos mínimos. Confirmaría que las directivas siguen aplicándose y que los servicios autorizados funcionan con las credenciales renovadas.

## Aprendizaje

En una revisión de Active Directory conviene mirar tanto dónde se guarda una credencial como qué autoridad tiene la cuenta que la usa. Son dos controles que se pueden comprobar por separado.

## Referencias técnicas

- [Microsoft Learn · Riesgos de credenciales en directivas de grupo](https://learn.microsoft.com/en-us/defender-for-identity/modified-unprivileged-accounts-gpo)
- [Microsoft Learn · Autenticación Kerberos en Windows Server](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)
