---
nombre: Vintage
dificultad: hard
resumen: La delegación de una identidad cambiaba el alcance según el equipo y el servicio de destino.
temas: Kerberos, Active Directory, AD CS
icono: assets/maquinas/htb/vintage.webp
enlace: https://app.hackthebox.com/machines/Vintage
formato: writeup
---

## Resumen y alcance

Identifiqué servicios y cuentas del dominio y registré qué equipo aparecía cuando cambiaba el contexto de identidad.

## Hallazgo y evidencia

Ordené las observaciones usando **identidad de origen, servicio y destino**. Eso me permitió distinguir el permiso propio de una cuenta de un permiso que dependía de una delegación sobre otro objeto. El resultado quedaba ligado al servicio donde lo había comprobado.

## Impacto

Si una delegación incluye más destinos de los necesarios, una identidad puede acabar autorizada para un servicio que pertenece a otra función o a otro grupo de equipos.

## Mitigación y verificación

Acotaría la delegación a destinos aprobados y comprobaría los permisos desde identidades distintas. La verificación registraría un servicio donde la operación deba funcionar y otro donde deba denegarse.

## Aprendizaje

Fue más fácil explicar los cambios de alcance cuando dejé de escribir solo el resultado y registré junto a él qué identidad lo había producido.

## Referencias técnicas

- [Microsoft Learn · Delegación y reducción de la superficie de Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/reducing-the-active-directory-attack-surface)
- [Microsoft Learn · Cuentas de servicio administradas de grupo](https://learn.microsoft.com/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/getting-started-with-group-managed-service-accounts)
