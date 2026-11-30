---
nombre: Lawunorder
resumen: Separé lo que dependía de mi sesión de lo que correspondía a la aplicación y sus datos.
formato: resena
temas: Web, Bases de datos, Permisos
---

## El reto

Lawunorder junta una aplicación web, archivos y una base de datos. Me interesaba saber con qué contexto de acceso se había producido cada resultado.

## Cómo lo enfoqué

Leí primero el comportamiento de la aplicación con la sesión que estaba usando. Luego separé las observaciones sobre archivos y datos. Cada bloque respondía a una pregunta distinta, desde lo que mostraba la aplicación hasta lo que permitía el servicio de datos.

## Qué me llevo

Ahora escribo la identidad y el recurso junto a cada observación. Eso me ayuda a explicar qué permiso llegó a demostrar la evidencia.

## Referencias técnicas

- [OWASP · Gestión y límites de las sesiones](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet)
- [OWASP · Comprobaciones de autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
