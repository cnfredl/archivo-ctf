---
nombre: Devhub
dificultad: medium
resumen: Contrasté código y HTTP para distinguir una ruta accesible de una operación autorizada.
temas: Web, HTTP, Autorización, Linux
icono: assets/maquinas/htb/devhub.webp
enlace: https://app.hackthebox.com/machines/903
formato: writeup
---

## Resumen y alcance

Empecé por los servicios de red y las rutas HTTP de la aplicación. El código publicado me ayudó a distinguir la función que recibía la petición del servicio que hacía el trabajo.

## Hallazgo y evidencia

Crucé **el comportamiento que veía en las respuestas HTTP con la lógica del código publicado y con el contexto interno del servicio**. Una de las comprobaciones devolvió una respuesta satisfactoria. La parte importante para el informe fue explicar qué función atendió la petición y bajo qué identidad, porque el código de estado por sí solo no describe el permiso que se evaluó.

## Impacto

Un usuario puede alcanzar una función con más autoridad de la prevista si la autorización se comprueba al entrar por una ruta y el servicio que ejecuta la operación acepta la llamada con otro contexto.

## Mitigación y verificación

Pondría el control de autorización en la función que realiza la operación y daría al servicio sus permisos mínimos. Para verificarlo, compararía el resultado de la misma operación bajo dos roles y revisaría el evento que deja la respuesta en el servicio.

## Aprendizaje

En una revisión web ahora anoto qué operación queda demostrada, además del código HTTP. La respuesta solo es una pieza de esa evidencia.

## Referencias técnicas

- [MDN · Peticiones, respuestas e intermediarios HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview)
- [OWASP · Comprobaciones de autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP · Registro de eventos y protección de datos sensibles](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
