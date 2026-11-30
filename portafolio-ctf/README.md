# Archivo CTF

Portafolio estático en español con portadas separadas para Hack The Box y echoCTF. El contenido de cada máquina se guarda en Markdown y genera una tarjeta y una ficha independiente.

## Personaliza la portada

Edita `perfil.json` con tu nombre público en `alias`, tu presentación y las URL completas de LinkedIn, GitHub, Hack The Box y echoCTF. La portada muestra los perfiles que tengan una URL. En `destacadas`, escribe los nombres de archivo de HTB sin la extensión `.md` en el orden en que quieres mostrarlos en la portada.

## Añade una máquina desde GitHub

1. Para un writeup de Hack The Box, copia `contenido/plantilla-htb.md` a `contenido/htb/`. Para una reseña de echoCTF, copia `contenido/plantilla-echoctf.md` a `contenido/echoctf/`. Usa un nombre de archivo en minúsculas, por ejemplo `mi-maquina.md`.
2. Completa `nombre`, `resumen` y, si los quieres mostrar, los `temas`. `enlace` acepta una URL con HTTPS.
3. Escribe o pega el texto debajo de la segunda línea `---`. Para incorporar un writeup a una ficha de HTB que ya existe, edita esa misma ficha, agrega `formato: writeup` al encabezado y pega tu texto debajo. Para una ficha breve puedes usar `contenido/plantilla.md`.
4. Sube el icono y las capturas a `src/assets/maquinas/`. Usa nombres de archivo sencillos, en minúsculas y sin espacios. En la ficha, escribe la ruta a partir de `assets/`, sin `src/`.

Por ejemplo, dentro del encabezado delimitado por líneas `---`:

```text
icono: assets/maquinas/htb/mi-maquina.webp
captura: assets/maquinas/htb/mi-maquina-1.webp | Descripción de la captura
captura: assets/maquinas/htb/mi-maquina-2.webp | Descripción de la segunda captura
```

Puedes omitir el icono y las capturas, o añadir una línea `captura:` por imagen. La sección inferior al encabezado admite Markdown.

Usa `dificultad` cuando tengas la clasificación de la plataforma. HTB admite `easy`, `medium`, `hard` e `insane`. Al guardar, las fichas se ordenan por dificultad y por nombre dentro de cada nivel. Las fichas sin nivel se ordenan al final. El catálogo de echoCTF se ordena por nombre y admite `beginner`, `basic`, `intermediate`, `advanced` y `expert`. Los niveles se muestran en inglés.

## Añade un proyecto, laboratorio o certificación

Copia `contenido/plantilla-proyecto.md` a `contenido/proyectos/` y cambia el nombre del archivo. Completa `nombre`, `tipo` y `resumen`. Si quieres mostrar la fecha, usa el formato `AAAA-MM`. En `enlace` puedes poner el repositorio, una página del proyecto o la URL que verifica tu credencial. Los registros con fecha se muestran de más reciente a más antiguo dentro de cada sección.

- Usa `proyecto` en `tipo` para trabajos propios que puedas describir y mostrar.
- Usa `laboratorio` cuando completes un laboratorio avanzado como [Zephyr de Hack The Box](https://www.hackthebox.com/blog/professional-labs-zephyr).
- Usa `certificacion` cuando obtengas [HTB CPTS](https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist) o [HTB CWES](https://academy.hackthebox.com/preview/certifications/htb-certified-web-exploitation-specialist).

## Estructura de las fichas

- **HTB.** Resumen y alcance, hallazgo y evidencia, impacto, mitigación y verificación, y aprendizaje. Indica qué prueba cada evidencia y cómo verificarías una corrección. El formato adapta la [guía de informes de OWASP](https://wstg.owasp.org/stable/5-Reporting/README/) y la [guía de pruebas de seguridad de NIST](https://csrc.nist.gov/pubs/sp/800/115/final) a un caso de laboratorio para portafolio.
- **echoCTF.** El reto, cómo lo enfoqué y qué me llevo. La reseña explica tu enfoque y un aprendizaje que puedas aplicar a otro reto. Las notas privadas son el lugar para la resolución completa.
- **Referencias técnicas.** Añade enlaces al final de la ficha cuando ayuden a entender un concepto o a comprobar una corrección.
- **Navegación.** El índice de la ficha se genera a partir de sus encabezados principales `##`. Los subapartados `###` se quedan dentro de la sección que les corresponde.

En la redacción, abre cada párrafo con la observación principal. Distingue qué mostró la prueba, qué consecuencias puede tener y qué corregirías. [Anatomía de un informe de Trail of Bits](https://trailofbits.com/anatomy-of-a-report/) · [Guía de párrafos de Google](https://developers.google.com/style/paragraph-structure)

Consulta las reglas antes de publicar contenido de [Hack The Box](https://help.hackthebox.com/en/articles/5188925-streaming-writeups-walkthrough-guidelines) o [echoCTF](https://echoctf.red/rules).

## Vista local

Descomprime este proyecto y abre `dist/index.html` en tu navegador. Si modificas el contenido, instala Node.js 20 o superior, abre la carpeta del proyecto en una terminal y ejecuta:

```sh
npm ci
npm run build
```

## Publica en GitHub Pages

1. Crea en GitHub un repositorio público vacío llamado `archivo-ctf`. Deja sin seleccionar las opciones para crear un README, una licencia y un archivo `.gitignore`.
2. Descomprime el ZIP y abre una terminal en la carpeta `portafolio-ctf`, junto a `package.json`. Cambia `TU_USUARIO` por tu usuario de GitHub y ejecuta estos comandos.

   ```sh
   git init -b main
   git add .
   git commit -m "Publicar Archivo CTF"
   git remote add origin https://github.com/TU_USUARIO/archivo-ctf.git
   git push -u origin main
   ```

3. En GitHub, abre **Settings → Pages**. En **Build and deployment → Source**, selecciona **GitHub Actions**. El proyecto ya incluye el flujo en `.github/workflows/pages.yml`.
4. Para el primer despliegue, abre **Actions → Publicar portafolio en GitHub Pages → Run workflow** y elige `main`. Al terminar, encontrarás la URL publicada en **Settings → Pages**. Con el nombre de repositorio de este ejemplo será `https://TU_USUARIO.github.io/archivo-ctf/`.

GitHub volverá a generar y publicar el sitio con cada cambio que guardes en `main`. La carpeta `dist/` del ZIP está incluida para abrirla en tu navegador y es generada de nuevo en GitHub Actions.

[Documentación de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Contenido inicial

La versión incluye 21 fichas de HTB y 16 reseñas de echoCTF. Las galerías aparecen al añadir sus capturas.

Los iconos de las máquinas pertenecen a Hack The Box. El de Bedside proviene de su [ficha de logro](https://labs.hackthebox.com/achievement/machine/1895929/927). Los demás se obtuvieron del [catálogo público de 0xdf](https://0xdf.gitlab.io/cheatsheets/htb-interactive). Las licencias tipográficas están en `src/assets/fonts/`.
