---
nombre: Monteverde
dificultad: medium
resumen: Un recurso compartido exponía material relacionado con la sincronización de identidades.
temas: Azure AD Connect, MSSQL, Identidades
icono: assets/maquinas/htb/monteverde.webp
enlace: https://app.hackthebox.com/machines/Monteverde
formato: writeup
---

## Resumen y alcance

Empecé por los servicios Windows y revisé qué archivos quedaban visibles en los recursos compartidos. El material que encontré me llevó a las cuentas relacionadas con la sincronización del directorio.

## Hallazgo y evidencia

Encontré **información operativa vinculada a una identidad de sincronización**. Registré el acceso al archivo como una observación aparte del alcance del servicio. La primera parte mostraba quién podía leer información sensible. La segunda explicaba por qué esa identidad tenía relevancia fuera del recurso donde apareció.

## Impacto

Si una cuenta de sincronización pierde su aislamiento, el incidente puede alcanzar dos entornos. Su función enlaza el directorio local con el servicio que depende de él.

## Mitigación y verificación

Restringiría la lectura del material de operación y auditaría las cuentas de Entra Connect. Validaría que una cuenta corriente queda fuera de los archivos y que la identidad autorizada conserva solo los permisos que necesita para sincronizar.

## Aprendizaje

El archivo explicó dónde estaba expuesta la información. La función de la cuenta explicó el riesgo real.

## Referencias técnicas

- [Microsoft Learn · Cuentas y permisos en Entra Connect](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-accounts-permissions)
- [OWASP · Gestión del ciclo de vida de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet)
