// ============================================================================
//  src/lib/historial-cliente.js
// ----------------------------------------------------------------------------
//  Historial que ve el cliente: solicitudes de cambio y avances de estado.
//  No incluye ediciones internas ni datos de usuarios; el historial completo
//  del equipo sigue viviendo en HistorialModal.
// ============================================================================

/**
 * Normaliza eventos de `actividad` para la vista del cliente.
 * Solo interesan los cambios de estado: ahí queda el motivo que escribió
 * el cliente y el avance posterior del equipo.
 *
 * @param {object[]} items
 * @returns {{id:string, fecha:string|null, anterior:string|null, nuevo:string|null, motivo:string|null}[]}
 */
export function historialCliente(items) {
  return (items ?? [])
    .filter((e) => e?.tipo === 'estado' && (e.estado_anterior || e.estado_nuevo))
    .map((e) => ({
      id: e.id ?? null,
      fecha: e.fecha_creacion ?? null,
      anterior: e.estado_anterior ?? null,
      nuevo: e.estado_nuevo ?? null,
      motivo: e.motivo ?? null,
    }))
    .sort((a, b) => {
      const ta = new Date(a.fecha ?? 0).getTime();
      const tb = new Date(b.fecha ?? 0).getTime();
      return tb - ta;
    });
}

/** ¿El evento contiene una petición de cambios del cliente? */
export function esSolicitudCambio(evento) {
  return Boolean(evento?.motivo)
    || (evento?.anterior === 'revision_conjunta'
      && (evento?.nuevo === 'borrador' || evento?.nuevo === 'en_diseno'))
    || (evento?.anterior === 'revision' && evento?.nuevo === 'borrador')
    || (evento?.anterior === 'revision_diseno' && evento?.nuevo === 'en_diseno');
}
