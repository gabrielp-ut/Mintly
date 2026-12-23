# Diseño de la landing de Mintly

## Composición editorial de la landing

La portada combina un fondo verde #197259 con un titular en crema y menta. En escritorio el árbol acompaña al texto. En móvil se coloca debajo de las acciones. La sección educativa permanece sobre blanco y la vista previa interactiva conserva sus datos de ejemplo.

El árbol se dibuja en `public/images/mintly-tree.svg` con trazos menta. La hoja suelta y su estela caen a la izquierda del árbol. La ilustración se adapta al espacio disponible y conserva sus proporciones. La firma manuscrita termina en un brote de dos hojas. La cabecera, el formulario de acceso y la barra lateral comparten el componente `MintlyLogo`, que muestra `public/images/mintly-signature.svg` con fondo transparente y texto alternativo «Mintly». El icono circular de la pestaña combina la inicial manuscrita con las dos hojas del brote.

## Iconos de Mintly

El original vectorial es `public/images/mintly-mark.svg`. Los PNG de 32 y 192 px permiten mostrar el icono en pestañas y marcadores. Para la pantalla de inicio, `public/apple-touch-icon.png` tiene 180 px y fondo opaco. El manifiesto `public/site.webmanifest` declara los PNG de 192 y 512 px y una variante adaptable de 512 px con margen para los recortes del sistema. Los accesos que usan el manifiesto abren `/app` en el navegador.

En Inicio de la aplicación aparece primero la distribución general del dinero. El gráfico de gastos por categoría queda debajo, en un desplegable cerrado por defecto, con resumen accesible y los mismos datos financieros.

La pregunta sobre datos reales se retiró por solicitud del propietario. La cabecera de la vista previa conserva “datos de ejemplo” para distinguir la demostración de una cuenta personal.

## Contenido y comportamiento

El ejemplo de febrero de 2027 presenta $60 recibidos, $11 realizados, $33 pendientes y $16 disponibles al día 4. Son 16 almuerzos de $2,75 de lunes a jueves. La vista de gastos identifica que muestra solo 5 de las 16 fechas. El ejemplo de metas usa un fondo acumulado distinto, claramente identificado.

Las pestañas Inicio, Gastos y Ahorros admiten clic y teclado con flechas, Inicio y Fin. Los enlaces llevan al acceso o registro existente; no hay controles de demostración que simulen un guardado.

## Referencias consultadas

- Actual Budget, Schedules: https://actualbudget.org/docs/schedules/ — separar movimientos realizados de compromisos próximos y explicar su fecha.
- Stripe, Table: https://docs.stripe.com/stripe-apps/components/table — referencia de presentación tabular. No se incorpora su componente ni su identidad.

Patrón que se prueba: primero disponible, después los importes que lo explican. Comprobar pidiendo identificar cuánto queda ($16) y cuánto ya está reservado ($33) sin abrir otra pantalla.

## Verificación

Para revisar esta composición, comprobar que se ven la copa, la hoja y la base del árbol sin recortes ni desplazamiento horizontal. Probar el acceso al registro y a la demostración, además del cambio de pestaña con teclado.
