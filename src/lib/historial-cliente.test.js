import { describe, expect, it } from 'vitest';
import { esSolicitudCambio, historialCliente } from './historial-cliente.js';

const EVENTOS = [
  {
    id: 'a',
    tipo: 'estado',
    fecha_creacion: '2026-11-25T13:51:30.602Z',
    estado_anterior: 'revision_conjunta',
    estado_nuevo: 'borrador',
    motivo: 'Cambiar el titular',
  },
  {
    id: 'b',
    tipo: 'edicion',
    fecha_creacion: '2026-11-25T14:00:00.000Z',
    estado_anterior: null,
    estado_nuevo: null,
    motivo: null,
  },
  {
    id: 'c',
    tipo: 'estado',
    fecha_creacion: '2026-11-25T16:45:32.713Z',
    estado_anterior: 'borrador',
    estado_nuevo: 'revision_conjunta',
    motivo: null,
  },
];

describe('historialCliente', () => {
  it('deja solo cambios de estado y los ordena del más reciente al más antiguo', () => {
    expect(historialCliente(EVENTOS).map((e) => e.id)).toEqual(['c', 'a']);
  });

  it('conserva el motivo que escribió el cliente', () => {
    const solicitud = historialCliente(EVENTOS).find((e) => e.id === 'a');
    expect(solicitud.motivo).toBe('Cambiar el titular');
  });

  it('tolera listas vacías', () => {
    expect(historialCliente(null)).toEqual([]);
  });
});

describe('esSolicitudCambio', () => {
  it('detecta por motivo o por la transición de rechazo', () => {
    expect(esSolicitudCambio({ motivo: 'Cambiar titular' })).toBe(true);
    expect(esSolicitudCambio({ anterior: 'revision_conjunta', nuevo: 'borrador' })).toBe(true);
    expect(esSolicitudCambio({ anterior: 'borrador', nuevo: 'revision_conjunta' })).toBe(false);
  });
});
