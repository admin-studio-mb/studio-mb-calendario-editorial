// ============================================================================
//  src/components/HistorialCliente.jsx
// ----------------------------------------------------------------------------
//  Bloque visible para el cliente con sus peticiones de cambio y los avances
//  posteriores del equipo. No es el historial técnico completo: no muestra
//  ediciones internas ni usuarios; eso queda en HistorialModal para el equipo.
// ============================================================================

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { esSolicitudCambio, historialCliente } from '../lib/historial-cliente.js';
import { ESTADO_LABEL } from '../lib/flujo.js';

function fechaLegible(valor) {
  if (!valor) return '';
  const d = new Date(valor);
  if (Number.isNaN(d.getTime())) return '';
  return format(d, "d MMM yyyy · HH:mm", { locale: es });
}

function estado(valor) {
  return ESTADO_LABEL[valor] ?? valor ?? '—';
}

/**
 * @param {object} props
 * @param {object[]} props.items Eventos de `/api/actividad`.
 * @param {string} [props.titulo]
 * @param {number} [props.limite] 0 = todos.
 */
export default function HistorialCliente({ items = [], titulo = 'Tus cambios', limite = 0 }) {
  const todos = historialCliente(items);
  const eventos = limite > 0 ? todos.slice(0, limite) : todos;
  if (eventos.length === 0) return null;

  return (
    <section className="rounded-xl border border-ink-200 bg-white overflow-hidden">
      <header className="px-4 py-3 border-b border-ink-100 bg-ink-50/50 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-ink-900">{titulo}</h3>
          <p className="text-[11px] text-ink-500 mt-0.5">
            Lo que pediste y cómo ha ido avanzando la publicación.
          </p>
        </div>
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
          {todos.length} {todos.length === 1 ? 'movimiento' : 'movimientos'}
        </span>
      </header>

      <ol className="divide-y divide-ink-100">
        {eventos.map((evento) => {
          const solicitud = esSolicitudCambio(evento);
          return (
            <li key={evento.id ?? `${evento.fecha}-${evento.nuevo}`} className="px-4 py-3 space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
                  solicitud
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-ink-50 text-ink-600 border-ink-100'
                }`}>
                  {solicitud ? 'Cambios pedidos' : 'Estado actualizado'}
                </span>
                <span className="text-[11px] text-ink-400 tabular-nums">{fechaLegible(evento.fecha)}</span>
              </div>

              {evento.motivo && (
                <p className="text-sm text-ink-800 whitespace-pre-line leading-relaxed">
                  {evento.motivo}
                </p>
              )}

              {evento.anterior && evento.nuevo && (
                <p className="text-[11px] text-ink-500 flex items-center gap-1.5 flex-wrap">
                  <span className="line-through text-ink-400">{estado(evento.anterior)}</span>
                  <span aria-hidden="true">→</span>
                  <span className="font-medium text-ink-700">{estado(evento.nuevo)}</span>
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {limite > 0 && todos.length > eventos.length && (
        <p className="px-4 py-2 border-t border-ink-100 text-[11px] text-ink-400">
          Hay {todos.length - eventos.length} movimiento{todos.length - eventos.length === 1 ? '' : 's'} más en el historial completo.
        </p>
      )}
    </section>
  );
}
