---
nombre: Brainrot
resumen: Puse las respuestas HTTP y la configuración de la aplicación en la misma revisión.
formato: resena
temas: Web, API, Aplicaciones
---

## El reto

En Brainrot, la primera vista de la aplicación web solo me mostraba cómo respondía. La configuración me dio otra manera de entender qué parte del entorno estaba atendiendo esas pruebas.

## Cómo lo enfoqué

Registré las respuestas de la API por separado y las comparé con lo que aparecía en la configuración. Eso me permitió acotar qué observaciones correspondían al servicio y cuáles dependían del contexto en que lo estaba revisando.

## Qué me llevo

Antes de atribuir un cambio de respuesta a una causa, me conviene anotar qué componente y qué configuración estaban presentes durante la prueba.

## Referencias técnicas

- [OWASP · Seguridad de APIs REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
- [MDN · Peticiones, respuestas e intermediarios HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview)
