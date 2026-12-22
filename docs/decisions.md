# Decisiones vigentes de Mintly

Estas decisiones explícitas del propietario prevalecen sobre los apartados históricos contradictorios de CODEX-INSTRUCTIONS.md.

- El disponible sí se acumula entre meses como capital rotativo, incluidos los déficits. No se convierte en un ingreso nuevo. Ahorros e inversiones permanecen apartados.
- La landing pública permanece en `/`; la aplicación está en `/app`. Historial se conserva como quinto destino. No eliminar esta funcionalidad durante correcciones.
- Configuración mantiene dos porcentajes editables: ahorro e inversión. El dinero utilizable es el complemento automático hasta 100%. Son sugerencias, no transferencias.
- Los aportes únicos de ahorro/inversión descuentan disponible al registrarse, aunque su fecha sea futura; los recurrentes se computan cuando llegan sus fechas. No cambiar esta decisión sin acordar el caso numérico con el propietario.
- Cada usuario reparte manualmente su ahorro acumulado entre metas. No duplicar dinero ni descontarlo otra vez. Un saldo superior al objetivo se conserva; únicamente la barra visual se limita a 100%.
- Los nombres de categoría usan mayúscula inicial y el resto minúsculas, según petición del propietario. No modificar conceptos escritos por el usuario.
- Las recurrencias mensuales de días 29–31 usan el último día del mismo mes cuando no existe el día original. Nunca pasan al mes siguiente.

## Integridad y actualización

- Crear movimientos, recurrencias y metas usa un UUID estable mientras el formulario permanece abierto. Un reintento no sobrescribe datos del intento ya guardado. Si cambia el formulario tras una respuesta perdida, se exige revisar el registro existente.
- Una escritura confirmada seguida de un fallo de lectura muestra un aviso de actualización pendiente. No se comunica como fallo de inserción.
- Las ediciones de movimientos comparan los valores originales para detectar cambios concurrentes. La base aplica unicidad por usuario/serie/fecha después de la migración incremental.
- Borrar un movimiento asociado y omitir su ocurrencia se hace en una transacción SQL. El reparto de metas comprueba la versión de las metas al abrir el formulario y una instantánea financiera antes de guardar bajo bloqueo por usuario.
- Las funciones SQL validan propiedad mediante RLS. El presupuesto de reparto se calcula con la lógica del cliente y se valida junto a su instantánea; no constituye una regla de presupuesto autónoma de la base frente a clientes modificados.
- La moneda sigue siendo una preferencia de formato sobre importes sin moneda por fila. No hay conversión FX: el selector explica esta limitación. Una política multidivisa necesita otro diseño de datos.

## Límites de verificación

Las pruebas de persistencia locales usan dobles de prueba para reproducir respuestas perdidas y errores de lectura. No certifican comportamiento real de Supabase, RLS, triggers, bloqueo concurrente o dos dispositivos. La migración y esas pruebas deben ejecutarse en un proyecto de ensayo autorizado antes de producción.
