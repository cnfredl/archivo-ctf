---
nombre: Strategy
resumen: Comparé respuestas de una API para decidir qué hipótesis seguía siendo útil.
formato: resena
temas: Web, APIs, Datos
---

## El reto

Strategy tenía varias líneas posibles entre la aplicación, su API y el servicio de datos. Lo difícil era elegir cuál revisar sin perder de vista lo que ya estaba comprobado.

## Cómo lo enfoqué

Agrupé las respuestas de la API por la pregunta que estaba probando. Cuando dos resultados mostraban lo mismo, los usaba para confirmar un comportamiento. Reservé las pruebas siguientes para las preguntas que seguían abiertas sobre la aplicación o los datos.

## Qué me llevo

Me resultó más fácil sostener una hipótesis cuando podía decir de antemano qué dos resultados la confirmarían o me harían descartarla.

## Referencias técnicas

- [MDN · Peticiones, respuestas e intermediarios HTTP](https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview)
- [OWASP · Seguridad de APIs REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
