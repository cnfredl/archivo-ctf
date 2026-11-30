---
nombre: Bedside
dificultad: medium
resumen: El flujo de PDF tenía una frontera entre recibir el archivo y procesarlo.
temas: Web, PDF, Procesamiento de archivos, Linux
icono: assets/maquinas/htb/bedside.webp
enlace: https://app.hackthebox.com/machines/927
formato: writeup
---

## Resumen y alcance

Revisé la aplicación web, localicé el flujo de archivos PDF y usé el código publicado para entender qué ocurría después de la carga. Quería seguir el archivo hasta el componente que lo procesaba.

## Hallazgo y evidencia

Pude separar **la recepción del documento en la aplicación y su interpretación en el entorno Linux**. Las rutas web me permitían observar cuándo se aceptaba un archivo. La revisión del código me dio contexto sobre lo que hacía el servicio después. En el informe conservé como piezas separadas la validación del archivo y los permisos del proceso que lo interpreta.

## Impacto

Un procesador de documentos abre una frontera de confianza. Si interpreta entradas externas con acceso a más recursos del necesario, un fallo en esa parte puede afectar datos fuera del flujo de PDF.

## Mitigación y verificación

Validaría el formato antes de enviarlo a procesamiento y aislaría el conversor con una identidad dedicada. La comprobación usaría un PDF admitido y una muestra que deba rechazarse. Revisaría que la primera siga procesándose y que la segunda quede registrada antes de que el conversor la reciba.

## Aprendizaje

El reto fue más fácil de explicar al seguir el documento de extremo a extremo. Cada componente me daba un punto distinto para revisar los permisos.

## Referencias técnicas

- [OWASP · Validación y aislamiento de archivos subidos](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [OWASP · Manejo seguro de datos serializados](https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet)
