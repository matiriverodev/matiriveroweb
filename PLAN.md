# Plan de matirivero

## Propósito y estado actual

La web personal de Matias Ezequiel Rivero presenta su mirada sobre código, IA y nuevas tecnologías. La página estática presenta su trabajo en desarrollo de software y automatización de tareas. Destaca los enlaces a GitHub y al correo de contacto. El indicador «Sitio en constante desarrollo» y el enlace a Instagram aparecen debajo.

- `index.html` contiene la navegación, la presentación, los enlaces, el pie y los metadatos SEO y Open Graph.
- `styles/main.css` define el tema oscuro, los acentos en cian, la distribución con Flexbox, los tamaños fluidos, la disposición en columna hasta 36 rem y la animación de entrada opcional.
- `assets/` contiene las fuentes Bricolage Grotesque, el ícono de Instagram, ambos logos y la portada de Open Graph de 1200 × 630 px.
- `src/index.js` está vacío. La página funciona sin cargar JavaScript.
- `package.json` no declara dependencias ni un proceso de compilación. El comando de prueba no ejecuta pruebas reales.

## Presentación — Implementada localmente

1. **Título principal (H1)** — Entre código, ideas y tecnología.
2. **Firma** — MATIAS EZEQUIEL RIVERO en Bricolage Grotesque Regular, con espaciado de 0.2 em.
3. **Descripción** — Desarrollo software y automatizo tareas. Me gusta investigar cómo la inteligencia artificial está cambiando nuestra forma de vivir y trabajar.

En Chrome a 320, 390, 768 y 1366 px de ancho, el título ocupa dos líneas y la firma una. No se detectaron desbordes horizontales ni errores de consola.

## Flujo de trabajo

Idea → debate con IA → incorporación al plan tras la aprobación explícita de Matias → implementación con Codex CLI.

Las instrucciones para cada sesión y las convenciones de código están en [AGENTS.md](AGENTS.md). Los estados posibles son pendiente, en curso o completada.

## Despliegue en producción

Hostinger publica `https://matirivero.com/` desde el repositorio de GitHub `matiriverodev/matiriveroweb`. Cada push a `main` activa el despliegue automático desde la raíz del repositorio (`./`) hacia `public_html`, incluso si solo cambia la documentación. Publicar con autorización de Matias.

El 19 de diciembre de 2026, hPanel mostró el despliegue del commit `5d35ba4a` como completado. Para verificar cada publicación, comparar el commit de `main` con el que figura en «Todos los despliegues» y revisar el sitio en producción.

Matias confirmó que eliminó manualmente de producción los ocho archivos internos y sin uso que se detallan abajo. Siguen en Git. La limpieza no cambia el origen del despliegue y un próximo push podría volver a publicarlos, junto con el nuevo `AGENTS.md`. No se verificó el acceso por URL tras la limpieza.

### Inventario para la migración

La web utiliza ocho archivos. Las rutas de la tabla son relativas a la raíz actual y deberán conservarse dentro de `public/`.

| Uso | Archivos |
| --- | --- |
| Página y estilos | `index.html`, `styles/main.css` |
| Tipografías | `assets/fonts/BricolageGrotesque_Bold.ttf`, `assets/fonts/BricolageGrotesque_Light.ttf`, `assets/fonts/BricolageGrotesque_Regular.ttf` |
| Imágenes y vista previa al compartir | `assets/imgs/logo_matirivero_white.png`, `assets/icons/icon-instagram.png`, `assets/imgs/portada.png` |

De los ocho archivos retirados, la variante Regular ahora se usa en la firma y debe volver a producción en el próximo despliegue. Los otros siete quedan fuera de la carpeta pública.

- **Documentación y configuración** — `PLAN.md`, `package.json` y `.gitignore`.
- **Código sin uso** — `src/index.js` está vacío y el HTML no lo carga.
- **Recursos sin uso actual** — `assets/imgs/logo_matirivero_black.png` y las variantes SemiBold y ExtraBold de Bricolage Grotesque en `assets/fonts/`.

El nuevo `AGENTS.md` también quedará en la raíz del repositorio, fuera de `public/`.

## Etapas aprobadas

### Etapa 1 — Evolución de la landing personal

**Estado** · Completada

**Objetivo** · Presentar a Matias con una identidad híbrida que combine su trabajo en desarrollo de software y automatizaciones con su mirada personal sobre tecnología e IA.

**Alcance** · Mejorar la página actual con HTML, CSS y JavaScript puros. Quedan fuera de esta etapa los frameworks, el blog, las páginas internas y el backend.

| Fase | Alcance | Criterio de verificación | Estado |
| --- | --- | --- | --- |
| 1. Presentación | Dar protagonismo al nombre, la actividad profesional y la curiosidad tecnológica de Matias. | El bloque principal explica quién es y qué hace e incluye «Bytes, código, IA y una mirada personal». | Completada |
| 2. Jerarquía visual | Ajustar títulos, espaciado y composición. Conservar el fondo oscuro, el cian y Bricolage Grotesque. Añadir efectos sutiles a los enlaces y una animación de entrada. | En móvil y escritorio se distinguen título, descripción y acciones. Los enlaces responden al puntero y al foco del teclado. La animación respeta la preferencia de movimiento reducido. | Completada |
| 3. Proyectos y contacto | Sustituir «Próximamente» por el indicador secundario «Sitio en constante desarrollo». Destacar «Ver mis proyectos» y «Contactarme». | Las dos acciones principales abren el perfil de GitHub y el correo a `hola@matirivero.com`, respectivamente. Instagram sigue accesible. | Completada |
| 4. Base técnica | Revisar encabezados, adaptación móvil y accesibilidad. Incorporar metadatos SEO y Open Graph, incluir los logos en Git y quitar el mensaje de consola. | Hay un H1 visible y encabezados ordenados. Se puede navegar con teclado y sin desborde horizontal en móvil. El HTML incluye los metadatos, el logo carga desde una copia limpia del repositorio y desaparece el mensaje de consola. | Completada |

**Verificación de la etapa** · Los criterios anteriores corresponden a la versión publicada en `5d35ba4a`. Se verificaron las cuatro fases en Chrome desde una copia limpia del índice de Git a 320, 390, 577, 768 y 1366 px de ancho. Se comprobaron el contenido, los destinos de los enlaces, el teclado, el movimiento reducido, los metadatos, las imágenes y la ausencia de desborde horizontal y mensajes de consola.

### Etapa 2 — Organización del proyecto y despliegue selectivo

**Estado** · Pendiente

**Objetivo** · Publicar automáticamente solo los archivos que usa la web, sin repetir la limpieza manual ni cambiar las URL de producción.

**Alcance** · Separar los archivos públicos de los internos, adoptar nombres de clases CSS en inglés y cambiar el directorio de origen en Hostinger. Conservar el repositorio, la rama `main`, el destino `public_html`, el diseño y el contenido existente al iniciar la migración.

#### Estructura prevista

- `public/` contendrá los ocho archivos del inventario, con `index.html` en su raíz y las carpetas `styles/` y `assets/` debajo.
- `resources/` guardará el logo negro y las dos fuentes sin uso.
- `src/index.js`, `AGENTS.md`, `PLAN.md`, `.gitignore` y `package.json` permanecerán fuera de `public/`.

| Fase | Objetivo y alcance | Criterio de verificación | Estado |
| --- | --- | --- | --- |
| 1. Preparación | Registrar la configuración vigente, respaldar `public_html` y comprobar cómo seleccionar `public/` en Hostinger. | Hay una copia recuperable, se conoce cómo restaurarla y se identificó dónde cambiar el origen. | Pendiente |
| 2. Organización local | Distribuir los archivos según la estructura prevista y conservar las rutas relativas. | Al servir `public/` como raíz, cargan los ocho archivos sin añadir `/public/` a las URL. | Pendiente |
| 3. Clases en inglés | Renombrar las clases existentes en español y actualizar todos sus selectores y referencias. | Las clases están en inglés. La comparación en móvil y escritorio confirma que se conservan diseño, textos, foco e interacciones. | Pendiente |
| 4. Migración en Hostinger | Con autorización, pausar el despliegue automático antes del push a `main`, subir los cambios, seleccionar `public/` como origen y desplegar. | hPanel indica `main`, origen `public/`, destino `public_html` y despliegue completado para el commit esperado. | Pendiente |
| 5. Validación y cierre | Revisar producción, comprobar que no queden archivos internos de despliegues anteriores y reactivar el despliegue automático. | Los ocho archivos públicos cargan, las rutas internas antiguas y nuevas no exponen su contenido y hPanel muestra la automatización activa. | Pendiente |

**Recuperación** · Si falla la publicación, mantener pausada la automatización, restaurar la copia de `public_html` y verificar el sitio antes de reintentar. Evitar desplegar la nueva estructura desde `./`.

**Cierre** · Al completar las verificaciones, actualizar la configuración vigente y el inventario en este plan con el resultado observado.
