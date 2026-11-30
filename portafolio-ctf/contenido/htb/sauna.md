---
nombre: Sauna
dificultad: easy
resumen: La configuración de una cuenta de dominio cambió lo que pude observar en Kerberos.
temas: Active Directory, Kerberos, Identidades
icono: assets/maquinas/htb/sauna.webp
enlace: https://app.hackthebox.com/machines/Sauna
formato: writeup
---

## Resumen y alcance

Identifiqué usuarios del dominio a partir de lo que mostraban los servicios Windows. Quería saber qué parte de esa lista era solo información de reconocimiento y qué cuentas tenían una configuración de autenticación que merecía revisar.

## Hallazgo y evidencia

Una cuenta tenía desactivada la **preautenticación de Kerberos**, la comprobación que normalmente ocurre antes de que el servidor entregue la respuesta inicial al solicitante. Dejé registrada esa diferencia como hallazgo de la cuenta. Su presencia en el listado de usuarios me había dado un nombre para revisar. La configuración de Kerberos fue la evidencia de la excepción.

## Impacto

Una cuenta con esa excepción pierde una comprobación temprana de identidad. El riesgo aumenta cuando se combina con contraseñas que pueden adivinarse y con acceso útil a otros servicios del dominio.

## Mitigación y verificación

Identificaría qué cuenta necesita la excepción y quién es responsable de ella. Al retirar las excepciones innecesarias, comprobaría que la preautenticación volvió a requerirse en las cuentas afectadas y que las sesiones legítimas siguen funcionando.

## Aprendizaje

El inventario de usuarios me sirvió para acotar la revisión. Lo que dio peso al informe fue poder señalar una configuración concreta de Kerberos.

## Referencias técnicas

- [Microsoft Learn · Autenticación Kerberos en Windows Server](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)
- [Microsoft Learn · Políticas de seguridad de Active Directory](https://learn.microsoft.com/en-us/training/modules/understand-active-directory-security-policies/)
