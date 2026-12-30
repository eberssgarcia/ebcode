# EBCODE

Portafolio bilingüe de Eber García. Abre [docs/index.html](docs/index.html) en un navegador. El sitio funciona sin instalar dependencias ni compilar archivos.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `docs/index.html` y `docs/404.html` | Página principal y página de error |
| `docs/data/` | Perfil, experiencia, proyectos, habilidades, formación y credenciales |
| `docs/js/core/` | Traducción, escape de HTML y controles de idioma y tema |
| `docs/js/components/` | Tarjetas, iconos, navegación, carrusel y animaciones |
| `docs/js/pages/` | Inicialización de cada página y registro de secciones en `home.js` |
| `docs/css/` | Estilos comunes, por componente, por sección y para impresión. Bibliotecas externas en `vendor/` |
| `docs/assets/` | Imágenes, ilustraciones de proyectos, iconos, fuentes y CV |
| `tests/` | Comprobaciones locales que quedan fuera del sitio publicado |

## Actualizar el contenido

Los archivos de `docs/data/` usan campos con nombre. Escribe las traducciones como `Español|English`. Si el texto es igual en ambos idiomas, basta con una versión.

Para añadir un proyecto, copia una entrada de [projects.js](docs/data/projects.js) y edita sus campos. El orden del archivo determina el orden de las tarjetas.

- `title`, `description` y `tags` contienen el título, la descripción y la lista de tecnologías.
- `repository` admite la URL de un repositorio de GitHub. Si lo omites, el enlace abre los repositorios del perfil. Puedes personalizar el texto del enlace con `linkLabel`.
- `graphic` corresponde al nombre de un SVG en [assets/projects](docs/assets/projects/) sin la extensión. Puedes reutilizar una ilustración o añadir otra con proporción 360 × 170.

Para añadir una sección, define sus datos en `docs/data/`, crea su función de presentación en `docs/js/components/sections.js` y regístrala en [home.js](docs/js/pages/home.js). Conserva los identificadores de las secciones existentes para mantener los enlaces directos. La navegación y la numeración se generan a partir de las secciones con contenido.

Los scripts se cargan con `defer` en el orden declarado en el HTML para que el sitio también funcione desde el sistema de archivos. Carga los archivos nuevos antes del script de página que los utiliza.

## Verificación y publicación

Con Node.js 18 o posterior, ejecuta `node --test` desde la raíz para verificar las rutas locales y las tarjetas de proyectos en ambos idiomas. El sitio se puede visitar sin Node.js.

El código fuente está en `main`. [GitHub Pages](https://eberssgarcia.github.io/ebcode/) publica desde la raíz de `gh-pages`. Para actualizar la web, sube los cambios a `main` y publica el contenido de `docs/` en `gh-pages`.

Antes de publicar, ejecuta `git fetch origin` y revisa `git diff --stat origin/gh-pages HEAD:docs`. Si las diferencias corresponden a la actualización, ejecuta estos comandos desde la raíz del repositorio en Bash o Zsh.

```sh
deployment=$(git commit-tree HEAD:docs -p origin/gh-pages -m "Publicar EBCODE desde $(git rev-parse --short HEAD)") &&
  git push origin "${deployment}:refs/heads/gh-pages"
```

Este comando crea un commit con los archivos de `docs/` de la revisión actual y conserva el historial de publicación. Comprueba el resultado en [GitHub Actions](https://github.com/eberssgarcia/ebcode/actions). La página 404 usa rutas desde `/ebcode/` para cargar sus recursos en URLs anidadas.

Ambos idiomas descargan el CV original en español desde `docs/assets/pdf/Eber-Garcia-CV.pdf`. Sustituye ese archivo conservando su nombre. Al publicar el sitio también se publican los datos de contacto incluidos en el PDF.

## Créditos

- Normalize.css 8.0.1 de Nicolas Gallagher y Jonathan Neal. [Licencia MIT](docs/css/vendor/normalize-LICENSE.md).
- [Logo original de Jenkins](https://www.jenkins.io/images/logos/jenkins/jenkins.svg) de Charles Lowell y The Jenkins Project, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), sin modificar.
- Manrope bajo [SIL Open Font License](docs/assets/fonts/Manrope-LICENSE.txt).
