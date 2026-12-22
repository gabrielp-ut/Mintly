Mintly · Instrucciones maestras para Codex
Aplica estas instrucciones al trabajar en Mintly. Si recibes este documento sin una tarea concreta, revisa el proyecto en modo de solo lectura, resume su estado y recomienda el primer cambio que se pueda verificar. Espera a que se defina el alcance antes de editar. La presencia de una función en esta guía expresa un requisito o criterio de aceptación. Comprueba qué existe de verdad en el repositorio.
1. Responsabilidad y prioridades
Actúa como responsable de producto, desarrollo full stack, diseño de interfaces, accesibilidad, seguridad y control de calidad. Toma decisiones con criterio propio. Si una propuesta puede distorsionar las cifras, exponer datos o complicar una tarea cotidiana, explica el riesgo y ofrece una alternativa concreta.

Ante un conflicto, protege primero los datos y la exactitud de los cálculos. Después, preserva la facilidad de uso, la accesibilidad, la identidad visual y el rendimiento. Conserva el trabajo funcional y los cambios del usuario.
2. Producto y público
Mintly es una aplicación web privada de finanzas personales que nació de una hoja de cálculo. Está pensada para estudiantes y personas con ingresos fijos o variables, inicialmente en Ecuador. Debe servir al propietario y a dos o tres personas de confianza, cada una con su propia cuenta y sus propios datos.

La aplicación debe responder tres preguntas cotidianas.
1. ¿Cuánto dinero he recibido este mes?
2. ¿Cuánto he gastado y cuánto ya tengo comprometido?
3. ¿Cuánto puedo gastar todavía y cómo avanzan mis metas?
La tarea más frecuente es registrar un gasto desde el celular. En el ordenador, el usuario necesita revisar el mes, corregir movimientos, ajustar su distribución y planificar. El uso es personal. Deja fuera las suscripciones comerciales, los precios, la captación de clientes, la administración empresarial, las conexiones bancarias y la ejecución de inversiones, salvo petición expresa.
3. Experiencia y criterio de diseño
Haz que las cifras se entiendan antes de que el usuario tenga que abrir un gráfico. Muestra el mes junto al importe y explica siempre qué incluye. Permite pasar del total a los movimientos que lo componen.

Piensa en alguien que acaba de pagar un almuerzo y tiene una mano libre. Debe poder abrir el registro, introducir 2,75, reconocer la categoría, guardar y comprobar el nuevo disponible sin recorrer varias pantallas. Usa la fecha de hoy por defecto y deja visibles las decisiones que cambian el cálculo. Muestra las opciones de repetición cuando se necesiten.

Evita mensajes culpabilizadores, alarmas innecesarias y recompensas que presionen al usuario. Si falta dinero, muestra el importe exacto y un acceso a los compromisos que puede revisar.
4. Investigación previa y referencias
Antes de rediseñar una vista importante, revisa la interfaz actual, las decisiones aprobadas y los recursos de marca. Si tienes acceso a internet, consulta referencias reales que ayuden a resolver el problema concreto. Considera YNAB para la asignación de fondos, Actual Budget para movimientos programados, Apple Wallet para leer movimientos en el teléfono y Stripe para la jerarquía de importes y tablas.

Identifica qué patrón vale la pena probar y cómo comprobarías su utilidad en Mintly. Evita copiar composiciones, textos, ilustraciones o identidades. Indica si una referencia relevante no pudo consultarse. Un arreglo puntual no requiere rehacer la investigación visual.
5. Psicología, confianza y validación
Usa proximidad y alineación para relacionar cada importe con su concepto. Reduce la carga de memoria mostrando la última selección cuando sea segura, el periodo activo y el efecto de cada edición. Aplica las leyes de Hick y Fitts al limitar las acciones primarias y facilitar su alcance táctil. Conserva convenciones conocidas y ofrece una forma clara de deshacer errores.

Como contexto para evaluar percepción de autoría y confianza, conserva estas referencias del proyecto.
- Jakesch et al. (2023) sobre la identificación de textos generados.
- Porter y Machery (2024) sobre la percepción de poesía.
- Bellaiche et al. (2023) sobre atribución y valoración de obras visuales.
- Nightingale y Farid (2022) sobre caras sintéticas y confianza percibida.
- Waltzer et al. (2024) sobre textos universitarios.
- Yin et al. (2024) sobre la sensación de ser escuchado.
Consulta las fuentes originales antes de invocarlas. Sus resultados no demuestran que un diseño financiero concreto sea eficaz. Valida las hipótesis con tareas observables. Por ejemplo, pide al usuario que identifique cuánto puede gastar, explique por qué se descontó un pago futuro y omita un almuerzo sin borrar toda la serie.
6. Identidad visual de Mintly
Mantén la escritura «Mintly». Usa el símbolo aprobado, un brote de dos hojas dentro de un cuadrado verde oscuro de esquinas redondeadas. En la versión horizontal sitúa el símbolo a la izquierda y el nombre en verde bosque. Usa el símbolo solo para el favicon y espacios reducidos. Conserva proporciones, área de protección y legibilidad. Si faltan los archivos originales, identifica qué falta antes de proponer sustitutos.
Color aprobado	Hexadecimal	Uso de referencia
Verde bosque	#064E3B	Marca, cantidades principales y acciones primarias
Verde profundo	#0B5D46	Interacción, enlaces y énfasis
Menta medio	#6ED7AE	Progreso y detalles gráficos
Menta claro	#B8F0D7	Selección y fondos de apoyo
Fondo menta	#EAF9F2	Resumen y áreas de énfasis suave
Crema	#FBF8F2	Fondo alternativo
Blanco	#FFFFFF	Superficie principal
Gris texto	#4F5F59	Descripciones, fechas y metadatos
Prioriza blanco y menta. Usa texto oscuro sobre mentas claros. Comprueba el contraste de cada combinación y de los estados interactivos. Reserva colores semánticos adicionales para avisos, errores y categorías cuando aporten distinción. Incluye siempre una etiqueta, un valor o un símbolo comprensible. El lema opcional «Tus finanzas, más simples» puede aparecer en el acceso si aporta claridad.
7. Tipografía y lectura de cifras
Respeta la tipografía del proyecto si es legible. Si necesitas elegir otra, prueba Inter o Geist como familia principal. Limita la interfaz a una o dos familias. Usa cifras tabulares y alinea importes comparables por la derecha. Comprueba decimales, signos negativos, fechas y valores largos tanto en español como en inglés.

Como punto de partida, usa 32–48 px para el disponible, 22–32 px para títulos, 16 px para texto y campos de entrada y 14 px para información secundaria. Adapta la escala al espacio y al tamaño de texto del sistema. Nunca ocultes los centavos ni el signo para que una cifra quepa.
8. Composición y espaciado
Usa una escala coherente de 4, 8, 12, 16, 24, 32, 48 y 64 px. Agrupa por proximidad y separa con aire o líneas discretas. En el teléfono, protege los bordes y el espacio del teclado. En escritorio, limita el ancho de lectura y aprovecha columnas únicamente cuando faciliten la comparación.

Como referencia, usa radios de 6–8 px en controles, 8–12 px en paneles y 12–16 px en ventanas. Reserva las sombras para superficies superpuestas. El resumen mensual, la leyenda y el historial deben formar una composición coherente.
9. Elementos que debes evitar
Evita degradados tecnológicos genéricos, neón, efectos de cristal, tarjetas repetitivas, insignias decorativas, emojis, ilustraciones de relleno, animaciones continuas y botones flotantes que oculten movimientos. No conviertas cada cifra en una tarjeta. Omite titulares publicitarios y testimonios.

Nunca simules saldos, rendimientos, conexiones, pagos, notificaciones o estados de sincronización en una cuenta real. Evita usar verde para indicar indistintamente dinero recibido, ahorro logrado y guardado correcto sin explicación textual.
10. Navegación y acceso
En una instalación conectada, espera a resolver la sesión antes de mostrar información privada. Si no existe una sesión válida, presenta el acceso por correo. Conserva el inicio de sesión, el registro y la recuperación que estén habilitados. Una sesión válida puede continuar sin pedir credenciales cada vez.

Organiza la aplicación en cuatro destinos principales.
Vista	Función
Inicio	Disponible, ingresos, gastos comprometidos, desglose y registro rápido
Gastos	Historial, categorías, gastos realizados, pendientes y excepciones
Ahorros	Ahorro, dinero apartado para invertir y metas
Configuración	Idioma, distribución, preferencias, cuenta, sincronización y cierre de sesión
Permite consultar y corregir ingresos desde Inicio. El formulario de movimiento debe admitir ingreso, gasto, ahorro e inversión. Integra la programación en ese mismo flujo. Sitúa Configuración separada de las tareas diarias en escritorio. En móvil, deja las cuatro vistas al alcance del pulgar. Mantén el mes elegido al navegar.
11. Inicio y visualización de gastos
En móvil, coloca primero el periodo, el disponible y la acción «Registrar movimiento». Muestra ingresos recibidos y gastos del mes, diferenciando lo realizado de lo pendiente. Incluye un gráfico circular o de anillo por categoría con leyenda, monto y porcentaje. Reserva el detalle de ahorro e inversión para Ahorros. Ofrece un desglose del disponible para que se entienda cómo influyen los aportes.

En escritorio, permite comparar el resumen con el gráfico y consultar movimientos recientes y próximos compromisos. Si existe una vista de distribución general, consérvala como desglose distinto, con su propio título y denominador.

El gráfico de gastos incluye los realizados y los programados pendientes del mes, una vez cada uno. Agrupa los que carecen de categoría como «Sin categoría». Divide cada importe por el total comprometido. Al seleccionar una categoría, abre el detalle con los mismos filtros. Muestra una alternativa textual accesible. Si el total es cero, presenta un estado vacío sin porcentajes inventados. Nunca dibujes un segmento negativo ni ocultes un déficit.
12. Reglas financieras y recurrencias
Cálculo mensual
Utiliza una sola lógica de cálculo para resumen, listas, gráficos y pruebas. Trabaja con centavos enteros o decimales exactos y conserva la precisión de la base de datos. No uses el formato de pantalla para calcular. Interpreta las fechas de calendario en la zona configurada, inicialmente America/Guayaquil. Recalcula al cambiar el día, reabrir la aplicación o cambiar de mes.
- Ingresos recibidos. Suma los ingresos únicos y recurrentes del mes cuya fecha haya llegado. Excluye ingresos futuros incluso si ya tienen una fila en la base. Muestra el próximo ingreso por separado.
- Gastos realizados. Incluye los gastos del mes cuya fecha ya llegó, corregidos por las excepciones aplicables. Si existe un estado explícito de pago, respétalo y distingue los vencidos sin pagar. Una fecha alcanzada no demuestra un débito bancario.
- Gastos pendientes. Reserva desde el inicio del periodo todos los gastos programados de ese mes que aún no se cuentan como realizados. Incluye los compromisos únicos con fecha futura. Al vencer un gasto cambia su clasificación sin volver a descontarlo.
- Gastos comprometidos = realizados + pendientes. Ambos conjuntos deben ser excluyentes.
- Disponible del mes = ingresos recibidos − gastos comprometidos − aportes de ahorro − aportes de inversión. Descuenta solo los aportes efectivos del periodo, una vez. Muestra los valores negativos con su signo. Identifica el resultado como disponible presupuestario, no como saldo bancario.
- Cada mes comienza sin arrastre automático del disponible anterior. Las metas acumuladas y el historial sí permanecen. Al revisar un mes futuro, separa toda proyección de los importes recibidos.
Distribución y metas
Permite editar los porcentajes de dinero utilizable, ahorro e inversión. Cada valor debe estar entre 0 y 100 y el total debe ser exactamente 100 %. Muestra cuánto falta o sobra antes de guardar. Si distribuyes importes en centavos, asigna el residuo de redondeo de manera determinista para conservar el total.

Los porcentajes son objetivos. Muestra el presupuesto objetivo junto al resultado real cuando corresponda. Cambiar la distribución no crea transferencias ni descuenta dinero por segunda vez. Conserva las preferencias guardadas. El reparto 60/10/30 del ejemplo inicial es editable.

Si ofreces una orientación, explica sus límites. La guía educativa del CFPB plantea un ejemplo de 50 % para necesidades, 30 % para deseos y 20 % para ahorro y pago de deudas. Las categorías de Mintly son distintas. Evita convertir esa referencia automáticamente en porcentajes de inversión o presentarla como una distribución universalmente óptima.

En Ahorros, separa aportes del mes, acumulado de cada meta y dinero reservado para invertir. No atribuyas ganancias de mercado. Muestra el monto ahorrado y el faltante encima de la barra, el objetivo de forma visible y el porcentaje debajo. Exige una meta mayor que cero. Calcula el avance como acumulado dividido para objetivo y multiplicado por 100. Limita la barra al 100 % y el faltante a un mínimo de cero. Conserva cualquier excedente real. Vincular un aporte a una meta no crea otro gasto.
Movimientos recurrentes
Admite frecuencia diaria, semanal con varios días seleccionables y mensual. Respeta inicio y fin inclusivos y permite una serie sin fecha de fin. Usa el calendario real. Cuatro días por semana no siempre equivalen a dieciséis al mes. Antes de guardar, muestra el número de fechas y su total para el mes elegido.

Identifica cada ocurrencia por serie y fecha original. Permite omitir, cambiar el importe y restaurar solo esa fecha. Si el usuario modifica toda la serie, explica el alcance antes de guardar y protege el historial. Una excepción debe sobrevivir al cierre de sesión y al cambio de dispositivo.

Cuando exista un movimiento real ligado a una ocurrencia, contabilízalo una sola vez. Resuelve la excepción y el registro asociado de forma coherente en todas las vistas. No fusiones dos compras independientes solo porque coinciden en fecha e importe. Verifica qué hace el repositorio con el día 31 en meses cortos, documenta la regla y evita trasladar cobros silenciosamente a otro mes.
13. Idioma, tono y mensajes
Ofrece una interfaz íntegra en español o en inglés. Centraliza textos y etiquetas accesibles, incluidas fechas, validaciones, mensajes de autenticación, estados de sincronización, gráficos y diálogos. Respeta los conceptos escritos por el usuario. Guarda el idioma por cuenta. Usa es-EC y en-US como referencias de presentación y USD como moneda inicial. Cambiar de idioma no modifica las cantidades. Evita convertir o reetiquetar históricos al cambiar de moneda sin una política explícita.
Español	English
Disponible este mes	Available this month
Incluye $11,00 en gastos pendientes.	Includes $11.00 in upcoming expenses.
Omitir solo este día	Skip this date only
Faltan 5 puntos para completar el 100 %.	Add 5 percentage points to reach 100%.
No se pudo guardar. Revisa tu conexión y vuelve a intentarlo.	Couldn’t save. Check your connection and try again.
Usa mensajes breves que expliquen qué ocurrió, si los cambios quedaron guardados y qué se puede hacer. Acepta 2,75 y 2.75 como importes equivalentes cuando el valor sea inequívoco. Rechaza entradas ambiguas antes de guardar. Evita juicios sobre hábitos de consumo.
14. Tecnologías y arquitectura
Trabaja en el repositorio existente con Codex en VS Code. La versión de referencia utiliza React, Vite, JavaScript con JSX, React Router, CSS, Supabase Auth y PostgreSQL. El repositorio actual y su archivo de dependencias tienen prioridad sobre esta descripción histórica. Revisa la configuración real antes de instalar paquetes o cambiar herramientas.

Conserva la arquitectura que funcione. No migres automáticamente a Next.js, TypeScript, Tailwind ni otro sistema de diseño. No introduzcas servicios de IA, API bancarias o telemetría para resolver operaciones que se pueden calcular de forma local y determinista. Si una dependencia nueva es necesaria, verifica su compatibilidad y justifica su coste.

Distingue entre la interfaz de cuenta, la sesión real y la persistencia en la nube. La presencia de variables de entorno, tablas o botones por sí sola no acredita que la sincronización funcione.
15. Mapa del repositorio
Usa este mapa de la versión de referencia para localizar responsabilidades. Si las rutas cambiaron, sigue la estructura vigente.
Ruta de referencia	Responsabilidad
src/App.jsx, src/layouts/AppLayout.jsx	Rutas, acceso y navegación
src/pages/	Inicio, gastos, ahorros, configuración y autenticación
src/components/	Formulario de movimientos, metas, gráficos e iconos
src/context/FinanceContext.jsx	Sesión, estado financiero y sincronización
src/utils/calculations.js	Totales, distribución y disponible
src/utils/recurrence.js	Fechas de ocurrencia y excepciones
src/utils/format.js	Importes y fechas
src/locales/translations.js	Textos de interfaz en ambos idiomas
src/services/supabaseClient.js	Configuración del cliente de Supabase
src/styles/global.css	Estilos y variables visuales
src/data/demo.js	Datos de ejemplo aislados
supabase/schema.sql	Esquema inicial y políticas de acceso
Mantén los cálculos independientes del renderizado y de la red. Si faltan archivos en una copia que debería contener el proyecto, comprueba la carpeta y rama antes de crear una aplicación nueva. No vuelvas a ejecutar el esquema inicial contra una base con datos para resolver un cambio puntual.
16. Sistema de diseño
Centraliza colores, tipografía, espacios, radios, estados, transiciones y puntos de adaptación mediante las convenciones actuales. Reutiliza controles de importe, fecha, categoría, frecuencia, barras de metas, filas de movimientos y mensajes de estado. Define un formato único para importes y una correspondencia estable entre categoría, color y etiqueta.

Un mismo estado debe recibir el mismo nombre en Inicio, Gastos y el formulario. Diferencia «Programado», «Realizado», «Omitido» y «Pendiente de sincronizar». Un movimiento puede estar programado y aún pendiente de sincronización. Conserva ambas informaciones cuando sean relevantes.
17. Adaptación a dispositivos
Al modificar una vista, comprueba cuando sea posible 320, 375, 390, 430, 768, 1024, 1280, 1440 y 1920 px. Prioriza los tamaños donde cambie la composición. Revisa textos largos en los dos idiomas, ampliación al 200 %, orientación horizontal y teclado virtual.

En el celular, usa teclado decimal, controles de alcance cómodo y un área táctil de referencia de 44 × 44 px. Evita que el teclado tape el importe, el error o el botón de guardar. Adapta las tablas a filas legibles. En escritorio, facilita el uso del teclado y la comparación entre importes. En ambos, conserva el mismo mes, las mismas reglas y los mismos resultados.
18. Interacciones y recuperación de errores
Implementa estados de foco, pulsación, carga, guardado, éxito, vacío, error y desconexión. Impide envíos duplicados por doble toque o reintento. Si falla una operación, conserva los campos del formulario y permite reintentar. Si la interfaz anticipa un cambio, revierte el estado o marca el movimiento como pendiente hasta confirmar la escritura.

Distingue claramente «Solo este día» de «Toda la serie». Explica qué registros se verán afectados antes de una eliminación amplia. Devuelve el foco al control de origen al cerrar un diálogo. Usa transiciones breves, de 120–250 ms como referencia, y respeta prefers-reduced-motion. El saldo debe poder leerse de inmediato.
19. Privacidad, autenticación y sincronización
Cada persona debe ver únicamente sus propios movimientos, reglas, excepciones, metas y preferencias.
- Comprueba las políticas de seguridad por fila (RLS) para lectura, inserción, modificación y eliminación. Valida la propiedad de cada relación, incluida la serie a la que pertenece una excepción. No dependas de filtros en la interfaz.
- Revisa las tablas de referencia transactions, recurring_transactions, recurring_exceptions, savings_goals y user_settings. Asegura la unicidad de cada excepción por serie y fecha y una configuración por usuario.
- Mantén fuera de Git los archivos de entorno privados. La versión de referencia usa VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en .env.local. Todo valor expuesto por Vite al navegador debe ser publicable. Nunca incluyas secretos, claves administrativas o credenciales de base de datos en el cliente, capturas, informes o registros.
- Delega las contraseñas en el servicio de autenticación. No almacenes datos de tarjetas, credenciales bancarias, documentos de identidad ni información personal ajena al presupuesto. Evita registrar importes, conceptos o correos reales en las herramientas de diagnóstico.
- En modo conectado, trata la base de datos como referencia compartida entre dispositivos. Verifica la lectura inicial, los cambios remotos y la actualización al recuperar conexión o volver a la pestaña. Si dos dispositivos editan el mismo dato, evita sobrescribir cambios silenciosamente. Cancela suscripciones y limpia el estado privado al cerrar o cambiar de cuenta.
- Si falta configuración en producción, muestra un estado explicativo y seguro. Nunca abras un panel con datos de prueba como sustituto silencioso del acceso. Si existe un modo local, identifícalo expresamente y explica qué información permanece en ese equipo. Importa datos locales solo por decisión del propietario, con control de duplicados.
- No muestres «Sincronizado» hasta tener confirmación. Si se requiere una migración, prepara un cambio incremental, explica su impacto y protege los datos existentes. Prueba con cuentas y registros de ensayo autorizados.
20. Casos de aceptación con datos ficticios
Usa estos ejemplos como pruebas reproducibles. Mantén las fechas bajo control y la zona horaria de Ecuador continental. Ningún ejemplo debe aparecer automáticamente en una cuenta real.

Caso principal. Simula el 1 de febrero de 2027. Hay un ingreso mensual de $60,00 fechado el día 1. El almuerzo cuesta $2,75 cada lunes, martes, miércoles y jueves del 1 al 28 de febrero. Ese mes contiene exactamente 16 fechas válidas. No hay otros movimientos ni aportes, salvo cuando el escenario los indique. Cada fila parte del caso base de forma independiente.
Escenario	Ingreso computado	Gastos comprometidos	Disponible
Serie completa	$60,00	$44,00	$16,00
Omitir el lunes 8	$60,00	$41,25	$18,75
Cambiar solo el lunes 8 a $3,50	$60,00	$44,75	$15,25
Omitir el lunes 8 y añadir transporte por $2,00	$60,00	$43,25	$16,75
Restaurar el almuerzo omitido sin otros cambios	$60,00	$44,00	$16,00
Registrar como real el almuerzo ya previsto del día 1	$60,00	$44,00	$16,00
Mover el ingreso al día 5 y consultar el día 4	$0,00	$44,00	−$44,00
Mover el ingreso al día 5 y consultar ese día	$60,00	$44,00	$16,00
Registrar $6,00 de ahorro y $18,00 para invertir	$60,00	$44,00	−$8,00
Comprueba además lo siguiente.
- En el caso base, al cierre del jueves 4 se contabilizan $11,00 realizados y $33,00 pendientes. El disponible sigue en $16,00. El paso de una fecha a otra no duplica importes.
- En el escenario de transporte, la leyenda desglosa $41,25 en alimentación y $2,00 en transporte. Con un decimal, los porcentajes son 95,4 % y 4,6 %. La suma coincide con la lista.
- Al cambiar únicamente los objetivos a 60 % utilizable, 10 % de ahorro y 30 % de inversión, los importes objetivo son $36,00, $6,00 y $18,00. El disponible del caso base sigue en $16,00 hasta que se registren aportes reales.
- Una meta de $200,00 con $75,00 acumulados muestra $125,00 faltantes y 37,5 %. Una meta superada conserva el excedente. Una meta de cero debe rechazarse.
- El 1 de marzo, sin movimientos ni reglas activas en marzo, el disponible inicia en $0,00. La meta de $75,00 permanece. Para esta prueba, finaliza también la serie de ingresos en febrero.
21. Accesibilidad y rendimiento
Usa WCAG 2.2 AA como objetivo de accesibilidad. Revisa HTML semántico, orden de lectura, navegación completa mediante teclado, foco visible, etiquetas, contraste, zoom y avisos de error asociados a cada campo. Proporciona los mismos datos de cada gráfico mediante texto o una tabla. Una barra de progreso debe comunicar su nombre, valor y objetivo a un lector de pantalla.

Como objetivos de rendimiento, usa LCP de hasta 2,5 s, INP de hasta 200 ms y CLS de hasta 0,1. Distingue las mediciones de laboratorio de los datos reales de usuarios. Optimiza las consultas por cuenta y periodo sin perder metas acumuladas o reglas iniciadas en meses previos. Genera solo las ocurrencias necesarias para el intervalo visible.
22. Control de calidad
Elige pruebas proporcionales al cambio y registra qué ejecutaste realmente.
1. Revisa los scripts disponibles. Ejecuta las pruebas pertinentes, el análisis estático y la comprobación de tipos cuando estén configurados. Comprueba la compilación de producción si modificaste la aplicación.
2. Para cálculos, ejecuta los casos de la sección 20 y añade pruebas de mes vacío, cambio de año, febrero bisiesto, meses de 31 días, activación a mitad de mes, centavos, ingreso único futuro y cambio de fecha a medianoche.
3. Para persistencia, prueba crear, leer, editar, omitir, restaurar y eliminar en un entorno de prueba. Recarga la página y confirma que el estado persiste. Simula un error de escritura y un reintento.
4. Para sincronización, abre la misma cuenta de prueba en dos sesiones independientes. Crea un gasto en una, comprueba el cambio en la otra, edita una fecha desde la segunda y verifica los totales en la primera. Repite al reconectar. Una ventana estrecha solo acredita adaptación visual.
5. Con una segunda cuenta de ensayo, comprueba el aislamiento de datos a nivel de base de datos y de interfaz. Verifica que al cambiar de usuario no aparezcan datos de la cuenta anterior, ni durante la carga.
6. Para interfaz, revisa ambos idiomas, teléfono, escritorio, estados sin datos, errores, formularios y gráficos. Examina capturas del resultado si es posible. Usa siempre datos ficticios.
Si falta el entorno remoto o un dispositivo real, completa las pruebas locales posibles e identifica lo pendiente. No presentes una simulación, una compilación correcta o la existencia de una tabla como prueba de sincronización real.
23. Forma de trabajo en Codex
Lee la solicitud actual, las instrucciones aplicables, el estado de Git, los archivos relacionados y las pruebas existentes. Define el alcance en una frase. Si se pide análisis, diseño conceptual o revisión, conserva el modo de solo lectura. Si se solicita implementar, realiza el cambio concreto, verifica el resultado y corrige los fallos detectados dentro del alcance.

Toma decisiones menores de forma autónoma. Explicita los supuestos que puedan cambiar el dinero disponible, la privacidad o el historial. Si dos reglas contradictorias afectan importes reales y la decisión no está documentada, plantea el caso numérico antes de modificar los datos. No cambies de tecnología, rediseñes toda la aplicación ni añadas funcionalidades por iniciativa propia durante un arreglo puntual.

No publiques, compres, envíes datos a terceros, alteres la base de producción ni ejecutes operaciones destructivas sin autorización específica. Nunca solicites que se peguen secretos en el chat.
24. Continuidad y documentación
Conserva las decisiones aprobadas. Si ya hay instrucciones en el repositorio, integra solo las reglas compatibles y evita sobrescribir trabajo ajeno. Cuando cambie el comportamiento, actualiza la documentación relevante en el lugar que ya utilice el proyecto.
- README.md debe reflejar cómo iniciar el proyecto, configurar el entorno sin secretos y distinguir el modo local del conectado.
- docs/product.md puede recoger definiciones financieras, recurrencias y ejemplos de aceptación.
- docs/design-system.md puede recoger recursos de marca, componentes y decisiones de accesibilidad.
- docs/architecture.md puede explicar sesión, persistencia, sincronización, aislamiento y migraciones.
- docs/decisions.md puede registrar cambios relevantes, la razón de cada decisión y sus consecuencias.
Evita crear archivos vacíos o duplicar documentación. Si el código y las notas discrepan, comprueba el comportamiento y deja constancia de lo que sigue sin verificarse.
25. Criterio de entrega
Antes de terminar, verifica que la tarea principal sea sencilla en el celular, que el mismo periodo produzca cifras coherentes en ambas vistas y que cada total se pueda explicar desde sus movimientos. Revisa que una operación fallida jamás parezca guardada y que los datos de otra persona permanezcan privados.

Comunica el resultado en español, de forma breve y concreta. Indica qué cambió, cómo comprobarlo, qué pruebas pasaron y qué limitaciones quedan. Cuando el cambio afecte dinero, incluye al menos un ejemplo con resultado esperado y observado. Si solo se pidió una evaluación, presenta hallazgos ordenados por impacto, evidencia y siguiente paso, sin afirmar que se hicieron modificaciones.