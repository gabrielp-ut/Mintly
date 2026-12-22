# Diseño de la landing de Mintly

## Dirección aprobada

Superficies blancas, texto oscuro y verde bosque #064E3B en marca, disponible y acciones. Verde profundo #0B5D46 para interacción. Menta #EAF9F2 solo en el resumen y la invitación final. El crema #FBF8F2 permanece dentro del archivo de marca original, no como fondo dominante de la página.

Una sola familia sans serif, cifras tabulares y columnas de importes alineadas a la derecha. Sin degradados, ilustraciones de relleno, barras ornamentales, mensajes flotantes ni titulares aspiracionales. Radios de 6–10 px y separadores discretos.

La pregunta sobre datos reales se retiró por solicitud del propietario. La cabecera de la vista previa conserva “datos de ejemplo” para distinguir la demostración de una cuenta personal.

## Contenido y comportamiento

El ejemplo de febrero de 2027 presenta $60 recibidos, $11 realizados, $33 pendientes y $16 disponibles al día 4. Son 16 almuerzos de $2,75 de lunes a jueves. La vista de gastos identifica que muestra solo 5 de las 16 fechas. El ejemplo de metas usa un fondo acumulado distinto, claramente identificado.

Las pestañas Inicio, Gastos y Ahorros admiten clic y teclado con flechas, Inicio y Fin. Los enlaces llevan al acceso o registro existente; no hay controles de demostración que simulen un guardado.

## Referencias consultadas

- Actual Budget, Schedules: https://actualbudget.org/docs/schedules/ — separar movimientos realizados de compromisos próximos y explicar su fecha.
- Stripe, Table: https://docs.stripe.com/stripe-apps/components/table — referencia de presentación tabular. No se incorpora su componente ni su identidad.

Patrón que se prueba: primero disponible, después los importes que lo explican. Comprobar pidiendo identificar cuánto queda ($16) y cuánto ya está reservado ($33) sin abrir otra pantalla.

## Verificación

La compilación y el renderizado pueden comprobarse localmente. La revisión visual a 320, 390, 768 y 1440 px, zoom al 200% y teclado debe completarse en navegador; no se considera realizada solo por disponer de media queries.
