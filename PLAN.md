# Plan de matirivero

## Propósito y estado actual

La web personal de Matias Ezequiel Rivero presenta su mirada sobre código, IA y nuevas tecnologías. La página estática presenta su trabajo en desarrollo de software y automatización de tareas. Destaca los enlaces a GitHub y al correo de contacto. El indicador «Sitio en constante desarrollo» y el enlace a Instagram aparecen debajo.

- `public/index.html` contiene la navegación, la presentación, los enlaces, el pie y los metadatos SEO y Open Graph.
- `public/styles/main.css` define el tema oscuro, los acentos en cian, la distribución con Flexbox, los tamaños fluidos, la disposición en columna hasta 36 rem y la animación de entrada opcional.
- `public/assets/` contiene las fuentes en uso de Bricolage Grotesque, el ícono de Instagram, el logo blanco y la portada de Open Graph de 1200 × 630 px.
- `src/index.js` está vacío. La rama de la etapa 3 carga `public/scripts/particles.js` para el fondo de la portada. Sin JavaScript se conserva el degradado original y la página sigue siendo funcional.
- `package.json` no declara dependencias ni un proceso de compilación. El comando de prueba no ejecuta pruebas reales.

## Presentación — Publicada

1. **Título principal (H1)** — Entre código, ideas y tecnología.
2. **Firma** — MATIAS EZEQUIEL RIVERO en Bricolage Grotesque Regular, con espaciado de 0.2 em.
3. **Descripción** — Desarrollo software y automatizo tareas. Me gusta investigar cómo la inteligencia artificial está cambiando nuestra forma de vivir y trabajar.

En las pruebas locales con Chrome a 320, 390, 768 y 1366 px de ancho, el título ocupa dos líneas y la firma una. No se detectaron desbordes horizontales ni errores de consola.

## Flujo de trabajo

Idea → debate con IA → incorporación al plan tras la aprobación explícita de Matias → implementación con Codex CLI en una rama por etapa → verificación → merge autorizado en `main` → eliminación de la rama.

Al iniciar cada etapa, crear una rama desde `main` actualizada y reutilizarla en todas sus fases. Tras confirmar en GitHub que el merge se completó y que no queda trabajo sin integrar, eliminar la rama local y la remota si existe. Las verificaciones de producción se realizan sobre la versión integrada.

Las instrucciones para cada sesión y las convenciones de código están en [AGENTS.md](AGENTS.md). Los estados posibles son pendiente, en curso o completada.

## Despliegue en producción

Hostinger publica `https://matirivero.com/` desde la rama `main` de `matiriverodev/matiriveroweb`. El origen es `public/` y el destino es `public_html`. El despliegue automático está activo. Cada push a `main` puede iniciar una publicación, incluso si solo cambia la documentación. Publicar con autorización de Matias.

El 21 de diciembre de 2026, Matias confirmó que hPanel mostró el despliegue de `dfd72af` como completado y la automatización activa. Para verificar cada publicación, comparar el commit de `main` con el que figura en «Todos los despliegues» y revisar el sitio en producción.

### Inventario de producción

La web utiliza ocho archivos. Las rutas de la tabla son relativas a `public/`, la raíz local de la web.

| Uso | Archivos |
| --- | --- |
| Página y estilos | `index.html`, `styles/main.css` |
| Tipografías | `assets/fonts/BricolageGrotesque_Bold.ttf`, `assets/fonts/BricolageGrotesque_Light.ttf`, `assets/fonts/BricolageGrotesque_Regular.ttf` |
| Imágenes y vista previa al compartir | `assets/imgs/logo_matirivero_white.png`, `assets/icons/icon-instagram.png`, `assets/imgs/portada.png` |

De los ocho archivos retirados en la limpieza manual anterior, la variante Regular volvió a producción y se usa en la firma. Los otros siete quedan fuera de la carpeta pública. Las rutas siguientes corresponden al despliegue anterior.

- **Documentación y configuración** — `PLAN.md`, `package.json` y `.gitignore`.
- **Código sin uso** — `src/index.js` está vacío y el HTML no lo carga.
- **Recursos sin uso actual** — `assets/imgs/logo_matirivero_black.png` y las variantes SemiBold y ExtraBold de Bricolage Grotesque en `assets/fonts/`.

`AGENTS.md` también queda en la raíz del repositorio, fuera de `public/`.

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

**Estado** · Completada

**Rama** · `etapa-2-despliegue-selectivo`, creada desde `main` en `ea2b887`. Integrada en `dfd72af` y eliminada localmente y en GitHub tras verificar el merge.

**Objetivo** · Publicar automáticamente solo los archivos que usa la web, sin repetir la limpieza manual ni cambiar las URL de producción.

**Alcance** · Separar los archivos públicos de los internos, adoptar nombres de clases CSS en inglés y cambiar el directorio de origen en Hostinger. Conservar el repositorio, la rama `main`, el destino `public_html`, el diseño y el contenido existente al iniciar la migración.

#### Estructura local

- `public/` contiene los ocho archivos del inventario, con `index.html` en su raíz y las carpetas `styles/` y `assets/` debajo.
- `resources/` guarda el logo negro y las dos fuentes sin uso.
- `src/index.js`, `AGENTS.md`, `PLAN.md`, `.gitignore` y `package.json` permanecen fuera de `public/`.

| Fase | Objetivo y alcance | Criterio de verificación | Estado |
| --- | --- | --- | --- |
| 1. Preparación | Registrar la configuración vigente, respaldar `public_html` y comprobar cómo seleccionar `public/` en Hostinger. | Hay una copia recuperable, se conoce cómo restaurarla y se identificó dónde cambiar el origen. | Completada |
| 2. Organización local | Distribuir los archivos según la estructura prevista y conservar las rutas relativas. | Al servir `public/` como raíz, cargan los ocho archivos sin añadir `/public/` a las URL. | Completada |
| 3. Clases en inglés | Renombrar las clases existentes en español y actualizar todos sus selectores y referencias. | Las clases están en inglés. La comparación en móvil y escritorio confirma que se conservan diseño, textos, foco e interacciones. | Completada |
| 4. Migración en Hostinger | Confirmar que el despliegue automático sigue pausado. Con autorización, integrar la rama de la etapa en `main`, verificar el merge en GitHub y eliminar la rama según el flujo acordado. Seleccionar `public/` como origen y desplegar con autorización. | hPanel indica `main`, origen `public/`, destino `public_html` y despliegue completado para el commit esperado. | Completada |
| 5. Validación y cierre | Revisar producción, comprobar que no queden archivos internos de despliegues anteriores y reactivar el despliegue automático. | Los ocho archivos públicos cargan, las rutas internas antiguas y nuevas no exponen su contenido y hPanel muestra la automatización activa. | Completada |

#### Verificaciones del 21 de diciembre de 2026

- **Preparación** · La [guía de Git de Hostinger](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/) distingue el directorio de origen del repositorio (`public/` en la migración) del directorio de destino (`public_html`). El MCP de Hostinger no expuso una operación para editar el origen de la integración de GitHub. Matias realizó el cambio en hPanel.
- **Integración** · Matias autorizó el commit, el push y el merge de la etapa con el despliegue automático pausado. Se tomó como referencia su confirmación de la pausa. El MCP no permitió consultar el interruptor de hPanel. Tras la migración, Matias confirmó en hPanel el despliegue de `dfd72af` y la reactivación de la automatización.
- **Respaldo manual** · Hostinger completó el respaldo de la cuenta el 21/12/2026 a las 12:48 ART. Se verificó en el catálogo la copia de archivos de las 12:45 ART (instantánea `d1861b30`, 1.661.831.375 bytes). Antes de la migración se observó `domains/matirivero.com/public_html` con `index.html`, `assets/`, `styles/` y `.git/`. Para recuperar el sitio, seleccionar solo esa carpeta de la copia de archivos. No se ensayó la restauración.
- **Organización local** · Con `public/` como raíz HTTP, los ocho archivos respondieron con el contenido esperado. Las rutas de documentación, configuración, JavaScript sin uso, recursos retirados en ambas ubicaciones y `/public/index.html` devolvieron 404. Los nueve recursos binarios se conservaron sin cambios.
- **Clases y presentación** · En HTML y CSS solo cambiaron cinco nombres de clase. En Chrome a 320, 390, 576, 577, 768 y 1366 px, las capturas antes y después fueron idénticas en reposo, con foco en el salto al contenido y en proyectos, y con el puntero sobre proyectos. Se comprobaron los destinos de los enlaces en el HTML, el foco de los siete enlaces, el salto al contenido, el movimiento reducido, las fuentes y las imágenes. Sin desbordes horizontales, solicitudes fallidas ni mensajes de consola.
- **Producción** · El MCP mostró únicamente los ocho archivos del inventario en `public_html`. El HTML, el CSS y las tres fuentes coincidieron byte por byte con `main`. Las tres imágenes se sirvieron en WebP y conservaron sus dimensiones. Las doce rutas comprobadas de archivos internos, recursos retirados y `/public/index.html` devolvieron 404.
- **Chrome en producción** · A 390 y 1366 px se verificaron la carga de fuentes e imágenes, los siete enlaces presentes, el salto al contenido y la ausencia de desborde horizontal. En la primera navegación automatizada hubo una verificación de navegador con 403 transitorio y una advertencia de Permissions-Policy sobre `interest-cohort`. La web cargó después. La solicitud automática de `/favicon.ico` devolvió 404.

**Recuperación** · Si falla una publicación, pausar la automatización, [restaurar los archivos desde hPanel](https://www.hostinger.com/support/4283700-how-to-restore-backups-at-hostinger/) seleccionando la fecha del respaldo y la carpeta `domains/matirivero.com/public_html` y verificar el sitio antes de reintentar. Evitar desplegar la nueva estructura desde `./`.

**Cierre** · Se verificó la publicación de los ocho archivos de `public/` sin cambios en las URL. La documentación, la configuración y los recursos sin uso quedaron fuera de `public_html`.

### Etapa 3 — Fondo interactivo de partículas «Entre llaves»

**Estado** · Implementación y verificación local completadas. Matias aprobó el resultado visual. Quedan pendientes la integración en `main` y la publicación.

**Rama** · `etapa-3-fondo-particulas`, creada desde `main` local en `748e417`. Al iniciar la etapa, `origin/main` estaba en `dfd72af`.

**Diseño** · Dos curvas de partículas cian sobre carbón enmarcan la presentación. En pantallas angostas se concentran en esquinas opuestas. Se mantienen el contenido, los enlaces y la animación de entrada existente.

**Interacción** · Tres capas decorativas de Canvas 2D se dibujan al iniciar y al cambiar el tamaño del fondo. CSS las desplaza en sentido contrario al cursor hasta 4, 10 y 20 px por eje. Vuelven al origen en 700 ms al salir de la presentación, cancelar el puntero o perder el foco de la ventana. En pantallas táctiles, incluidas las híbridas, y con movimiento reducido, el fondo permanece estático.

**Mantenimiento** · En `public/scripts/particles.js`, cada entrada de `layers` define el recorrido por eje, la cantidad base, el radio y la opacidad. Si aumenta el recorrido máximo, mantener `--bleed` en `public/styles/main.css` por encima de ese valor para que los bordes del lienzo queden fuera de la vista. El contenedor decorativo está oculto a los lectores de pantalla y deja pasar los clics.

**Verificación local** · Chrome a 320, 390, 576, 577, 768, 1024, 1366 y 1440 px. Se comprobó la posición estable del título y los botones, el desplazamiento diferenciado y el retorno gradual con mouse, la emulación táctil hasta 576 px y el cambio de preferencia de movimiento. Se revisaron capturas a 390 y 1366 px. Los nueve archivos públicos respondieron correctamente. Se verificaron el foco de los siete enlaces y el salto al contenido. Sin desbordes horizontales, solicitudes fallidas ni mensajes de consola.

**Pendiente** · Tras una publicación autorizada, verificar en producción los nueve archivos, incluido `scripts/particles.js`, y actualizar el inventario. No se probó en dispositivos físicos ni se midió el rendimiento en hardware móvil.
