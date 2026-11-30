---
nombre: Forest
dificultad: easy
resumen: Un grupo de Exchange tenía permiso para cambiar el acceso al objeto del dominio.
temas: Active Directory, Exchange, ACL
icono: assets/maquinas/htb/forest.webp
enlace: https://app.hackthebox.com/machines/Forest
formato: writeup
---

## Resumen y alcance

Forest fue una de mis primeras máquinas de Active Directory. Ya había identificado varias cuentas del dominio. La pregunta que me hizo avanzar fue qué permisos tenía realmente la cuenta de servicio que estaba revisando.

## Hallazgo y evidencia

Encontré un grupo asociado a Exchange con capacidad de **modificar la lista de permisos del objeto del dominio**. La evidencia estaba en las relaciones del directorio, entre la cuenta, los grupos de los que dependía y el permiso asignado al objeto. Ahí entendí por qué una cuenta con una función de servicio podía acabar dentro de un grupo con autoridad sobre algo mucho más amplio.

## Impacto

Quien puede cambiar esa lista de permisos controla a quién se le concede acceso a operaciones del directorio. Una delegación que empieza en Exchange puede afectar al dominio entero si alcanza ese objeto.

## Mitigación y verificación

Revisaría la entrada de la lista de permisos y confirmaría qué tarea de Exchange necesita cubrir. Después de limitarla, comprobaría que una cuenta operativa puede seguir haciendo su trabajo en Exchange y que perdió la facultad de modificar permisos en el objeto del dominio.

## Aprendizaje

Fue el reto en el que empecé a leer Active Directory como un mapa de relaciones. La pertenencia a un grupo explicaba el hallazgo mejor que el nombre de la cuenta.

## Referencias técnicas

- [Microsoft Learn · Permisos divididos entre Exchange y Active Directory](https://learn.microsoft.com/es-es/exchange/permissions/split-permissions/split-permissions)
- [Microsoft Learn · Seguridad y mínimo privilegio en Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)
