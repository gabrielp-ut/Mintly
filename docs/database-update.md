# Actualización incremental de integridad

Archivo: `supabase/migrations/20261222_financial_integrity.sql`.

Aplicar primero a una copia/proyecto de ensayo. No volver a ejecutar el esquema inicial sobre producción. Hacer respaldo de las tablas financieras por los medios del administrador antes del cambio.

La migración:

- Crea una clave única parcial de movimientos por usuario, recurrencia y fecha. Si hay duplicados, aborta sin borrar datos; el propietario debe revisarlos individualmente.
- Serializa cambios del historial de cada usuario con bloqueos transaccionales.
- Añade `mintly_delete_transaction`: comprueba la fila original, omite la ocurrencia y borra el movimiento en la misma transacción.
- Añade `mintly_allocate_goals`: contrasta la instantánea del historial y las metas, valida el reparto y guarda todos los importes en una transacción con RLS.

El cliente necesita estas funciones para borrar movimientos y guardar repartos. Si falta la migración, la operación falla de forma visible; no se usa un fallback de escrituras parciales. La navegación y los cálculos no requieren las funciones.

Verificación remota pendiente:

1. Usuario de ensayo A: crear/editar/borrar un movimiento. Comprobar que no reaparece la ocurrencia omitida al recargar.
2. Repetir la petición de creación con el mismo UUID tras simular pérdida de respuesta: debe existir una sola fila.
3. Dos sesiones de A: editar el mismo movimiento. La segunda edición basada en datos antiguos debe fallar con aviso de conflicto.
4. Abrir reparto en ambas sesiones y guardar diferentes distribuciones. La segunda no debe sobrescribir silenciosamente la primera.
5. Aportar/editar ahorro mientras se guarda reparto. Debe guardarse un reparto coherente con la instantánea comprobada o rechazarse para revisión.
6. Usuario B: comprobar que no puede leer/modificar filas de A ni usar las funciones con sus identificadores.
7. Simular fallos: verificar rollback y conservación de campos. Las posibles cancelaciones por interbloqueo se comunican como error y permiten reintentar.

No se aplicó esta migración a producción desde Codex.
