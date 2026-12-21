# Instrucciones para trabajar en matirivero

## Al iniciar cada sesión

- Leé `PLAN.md` en la raíz. Ahí figuran el propósito de la web, las decisiones aprobadas, el estado de cada fase y la configuración de producción.
- Revisá `git status` y los cambios locales relevantes. Preservá el trabajo previo de Matias.
- Trabajá únicamente en la etapa o fase que Matias indique. Si el pedido es de análisis, propuesta o documentación, respetá ese alcance. La aprobación de una etapa no inicia su implementación.

## Forma de trabajo

- Conversá en español rioplatense. Debatí las ideas con Matias e incorporalas al plan después de su aprobación.
- Al implementar, mantené el diseño, los textos y las rutas públicas salvo que el alcance aprobado requiera cambiarlos.
- Priorizá HTML semántico, CSS y JavaScript nativos. Conservá la navegación por teclado, el diseño adaptable y el respeto por la preferencia de movimiento reducido.
- Usá nombres de clases CSS en inglés. Mantené sincronizadas las referencias en HTML, CSS y JavaScript. Aplicá la convención a las clases nuevas y migrá las existentes en la fase prevista en `PLAN.md`. La convención no implica traducir el contenido visible.
- Verificá los criterios de la fase antes de marcarla como completada. Para cambios en la web, probá en móvil y escritorio, revisá los enlaces, los recursos y la consola. Registrá en `PLAN.md` el estado y las verificaciones realizadas.
- Al cerrar, resumí los archivos modificados, las pruebas y lo que quede sin verificar.

## Git y producción

- Hacé commits, pushes o cambios en Hostinger solo con autorización explícita de Matias. Revisá qué se incluye antes de publicar.
- Cada push a `main` puede actualizar la web pública, incluso si solo cambia la documentación. Consultá en `PLAN.md` el origen de despliegue vigente y el procedimiento de migración antes de publicar.
- Mantené las instrucciones, el plan y la configuración de desarrollo fuera del contenido público. No guardes credenciales en el repositorio.
