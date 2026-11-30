---
nombre: Resolute
dificultad: medium
resumen: Una transcripción de PowerShell dejó información administrativa al alcance de otra cuenta.
temas: Active Directory, WinRM, DNS
icono: assets/maquinas/htb/resolute.webp
enlace: https://app.hackthebox.com/machines/Resolute
formato: writeup
---

## Resumen y alcance

Empecé revisando las cuentas del directorio y el acceso remoto en Windows. Cuando encontré archivos de transcripción de PowerShell, cambié la investigación de quién podía conectarse a qué información podía leer después de conectarse.

## Hallazgo y evidencia

La transcripción contenía **información de autenticación usada durante una tarea administrativa**. Por separado, la revisión de grupos mostró que una de las identidades relacionadas con el caso pertenecía al grupo de administración de DNS. El archivo explicó la exposición inicial y el grupo explicó por qué esa exposición importaba más allá del registro.

## Impacto

Un registro pensado para auditoría puede convertir una credencial de uso puntual en información disponible para quien pueda leerlo. Cuando la identidad está ligada a DNS, el alcance del incidente también puede llegar a un servicio del que depende el dominio.

## Mitigación y verificación

Mantendría el registro de actividad y protegería la lectura de las transcripciones. Evitaría que las tareas de administración escriban secretos en ellas y revisaría la pertenencia a administradores de DNS. Validaría el cambio generando una transcripción con datos ficticios y revisando qué queda registrado y quién puede leerlo.

## Aprendizaje

A partir de esta máquina, cuando reviso una tarea administrativa también pregunto qué deja escrito y qué rol tiene acceso al archivo.

## Referencias técnicas

- [Microsoft Learn · Directivas de transcripción de PowerShell](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_group_policy_settings?view=powershell-7.5)
- [OWASP · Registro de eventos y protección de datos sensibles](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
