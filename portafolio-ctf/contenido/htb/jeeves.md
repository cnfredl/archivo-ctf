---
nombre: Jeeves
dificultad: medium
resumen: Jenkins y un almacén KeePass compartían el entorno Windows.
temas: Windows, Jenkins, KeePass
icono: assets/maquinas/htb/jeeves.webp
enlace: https://app.hackthebox.com/machines/Jeeves
formato: writeup
---

## Resumen y alcance

Empecé por el servicio de automatización Jenkins. Al revisar los archivos del servidor encontré un almacén KeePass, que hizo necesario separar dos preguntas sobre el acceso al mismo equipo.

## Hallazgo y evidencia

Registré **la capacidad de operar la automatización** y, en otro bloque, la lectura del archivo que almacenaba secretos. El acceso al servicio me situaba en el servidor. La presencia del archivo y sus permisos explicaban qué material sensible podía verse desde allí.

## Impacto

El alcance de un incidente en Jenkins aumenta cuando la cuenta de automatización también puede acceder a un almacén de secretos destinado a otras tareas. La aplicación y esos secretos quedan expuestos por la misma identidad.

## Mitigación y verificación

Separaría las cuentas que ejecutan trabajos de Jenkins de las que administran ese material. Comprobaría que la cuenta de automatización conserva acceso a los recursos necesarios para una tarea aprobada y queda fuera del almacén que no necesita.

## Aprendizaje

Encontrar KeePass fue el punto que me hizo preguntar qué más podía leer la identidad que ejecutaba la automatización.

## Referencias técnicas

- [Jenkins · Controles de acceso](https://www.jenkins.io/doc/book/security/access-control/)
- [OWASP · Gestión del ciclo de vida de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet)
