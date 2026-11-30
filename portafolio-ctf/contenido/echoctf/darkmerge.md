---
nombre: Darkmerge
resumen: Comparé lo que enviaba el formulario con la respuesta de la API.
formato: resena
temas: Web, API
---

## El reto

Darkmerge me hizo revisar una aplicación desde dos vistas. En el navegador tenía el formulario. Por separado podía observar qué devolvía el servicio.

## Cómo lo enfoqué

Puse una petición junto a su respuesta para seguir qué datos salían del formulario y qué resultado venía de la API. La pregunta que orientó el resto fue qué parte de lo que veía pertenecía al navegador y qué parte generaba el servidor. La interfaz sola no me daba esa distinción.

## Qué me llevo

Ahora trato el formulario como punto de observación. La evidencia de lo que una cuenta puede consultar o modificar tiene que venir del comportamiento del servicio.

## Referencias técnicas

- [OWASP · Comprobaciones de autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP · Seguridad de APIs REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
