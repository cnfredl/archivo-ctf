---
nombre: Intelligence
dificultad: medium
resumen: Los documentos web dieron nombres de cuentas y la revisión del dominio aclaró cuál operaba el servicio.
temas: gMSA, DNS, Kerberos
icono: assets/maquinas/htb/intelligence.webp
enlace: https://app.hackthebox.com/machines/Intelligence
formato: writeup
---

## Resumen y alcance

Empecé por los documentos disponibles en el servicio web. Los usé para orientar la revisión de identidades y después contrasté esa información con DNS y la configuración del servicio en el dominio.

## Hallazgo y evidencia

Los documentos aportaron **nombres que me sirvieron para el inventario de cuentas**. Al revisar el dominio, las observaciones de DNS y las identidades de servicio aportaron información distinta. El nombre me ayudaba a localizar un servicio. La identidad asociada y su delegación me permitían explicar qué autorización podía llegar hasta él.

## Impacto

La exposición de nombres internos facilita relacionar recursos públicos con identidades del dominio. El alcance sube cuando una cuenta de servicio tiene una delegación que incluye servicios que no necesita.

## Mitigación y verificación

Revisaría la información de los documentos que salen a la web y delimitaría qué equipos y servicios pueden usar las identidades administradas. Comprobaría por separado los derechos sobre DNS y los destinos permitidos por la delegación.

## Aprendizaje

Separar nombre, identidad y autorización me evitó tratar todo lo que venía en los documentos como evidencia del mismo permiso.

## Referencias técnicas

- [MDN · Sistema de nombres de dominio](https://developer.mozilla.org/en-US/docs/Glossary/DNS)
- [Microsoft Learn · Cuentas de servicio administradas de grupo](https://learn.microsoft.com/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/getting-started-with-group-managed-service-accounts)
