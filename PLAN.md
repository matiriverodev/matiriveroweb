# Plan de matirivero

## Propósito y estado actual

La web personal de Matias Ezequiel Rivero presenta su mirada sobre código, IA y nuevas tecnologías. La página estática presenta su trabajo en desarrollo de software y automatización de tareas. Destaca los enlaces a GitHub y al correo de contacto. El indicador «Sitio en constante desarrollo» y el enlace a Instagram aparecen debajo.

El dominio de producción es `https://matirivero.com/`. La web se aloja en Hostinger y está conectada al repositorio de GitHub `matiriverodev/matiriveroweb`.

- `index.html` contiene la navegación, la presentación, los enlaces, el pie y los metadatos SEO y Open Graph.
- `styles/main.css` define el tema oscuro, los acentos en cian, la distribución con Flexbox, los tamaños fluidos, la disposición en columna hasta 36 rem y la animación de entrada opcional.
- `assets/` contiene las fuentes Bricolage Grotesque, el ícono de Instagram, ambos logos y la portada de Open Graph de 1200 × 630 px.
- `src/index.js` está vacío. La página funciona sin cargar JavaScript.
- `package.json` no declara dependencias ni un proceso de compilación. El comando de prueba no ejecuta pruebas reales.

## Flujo de trabajo

Idea → debate con IA → incorporación al plan tras la aprobación explícita de Matias → implementación con Codex CLI.

Al iniciar cada sesión, leer este plan y trabajar únicamente en la etapa aprobada que indique Matias. Si no indica una etapa, no iniciar la implementación.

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

**Verificación de la etapa** · Se verificaron las cuatro fases en Chrome desde una copia limpia del índice de Git a 320, 390, 577, 768 y 1366 px de ancho. Se comprobaron el contenido, los destinos de los enlaces, el teclado, el movimiento reducido, los metadatos, las imágenes y la ausencia de desborde horizontal y mensajes de consola.

Los estados posibles son pendiente, en curso o completada.
