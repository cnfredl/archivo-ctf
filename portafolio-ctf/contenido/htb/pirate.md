---
nombre: Pirate
dificultad: hard
resumen: La segmentación limitaba la red y las identidades de servicio tenían su propio alcance.
temas: Windows, Identidades de servicio, Segmentación
icono: assets/maquinas/htb/pirate.webp
enlace: https://app.hackthebox.com/machines/Pirate
formato: writeup
---

## Resumen y alcance

Empecé por identificar los servicios de varios equipos Windows. Cuando en la revisión aparecieron identidades de servicio administradas, la pregunta pasó a ser desde qué equipos y ante qué servicios tenían autorización.

## Hallazgo y evidencia

Organicé la evidencia en un mapa con **equipo de origen, servicio de destino e identidad observada**. Los resultados de red y de acceso a recursos compartidos me dijeron qué equipos podían comunicarse. Las observaciones de cuentas y permisos me ayudaron a ubicar dónde cambiaba el contexto de autorización. Al reunir las dos piezas pude explicar qué parte de la frontera dependía de la red y cuál de los permisos.

## Impacto

Dos equipos pueden tener conectividad por una razón legítima. Si una identidad administrada obtiene permisos en más destinos de los previstos, la red sigue segmentada y aun así aumenta el alcance de un incidente en esa identidad.

## Mitigación y verificación

Revisaría qué equipos pueden usar cada identidad administrada y limitaría los accesos a destinos necesarios. Comprobaría el servicio desde un equipo autorizado y desde otro fuera del ámbito para verificar ambos límites.

## Aprendizaje

Me sirvió anotar la identidad y el equipo junto a cada resultado. Sin esa relación habría terminado atribuyendo a la red decisiones que dependían de la autorización.

## Referencias técnicas

- [Microsoft Learn · Cuentas de servicio administradas de grupo](https://learn.microsoft.com/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/getting-started-with-group-managed-service-accounts)
- [Microsoft Learn · Delegación y reducción de la superficie de Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/reducing-the-active-directory-attack-surface)
