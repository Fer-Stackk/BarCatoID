import React, { useEffect, useState } from 'react'
import { getMovimientos } from '../services/inventoryService'

const S = `
  .hh1  { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 800; color: var(--red); margin-bottom: 6px; }
  .hsub { color: var(--text-muted); margin-bottom: 28px; }
  .htable { background: white; border-radius: 14px; box-shadow: var(--shadow-md); overflow-x: auto; }
  .be { background: #e8f5e9; color: #2e7d32; padding: 4px 14px; border-radius: 99px; font-size: var(--text-xs); font-weight: 700; white-space: nowrap; }
  .bs { background: #fde8e8; color: #b71c1c; padding: 4px 14px; border-radius: 99px; font-size: var(--text-xs); font-weight: 700; white-space: nowrap; }
`

const fmt = (f) => f ? new Date(f).toLocaleString('es-EC', { dateStyle: 'medium', timeStyle: 'short' }) : '—'

export default function HistorialPage() {
  const [movs, setMovs]       = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMovimientos()
      .then(setMovs)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <style>{S}</style>
      <h1 className="hh1">Historial de Movimientos</h1>
      <p className="hsub">Registro de entradas y salidas de inventario</p>

      <div className="htable animate-fade-up">
        {loading ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Cargando historial...</div>
        ) : movs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Sin movimientos registrados</p>
            <span>Los movimientos de inventario apareceran aqui.</span>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Tipo</th>
                <th>Cantidad</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {movs.map((m, i) => (
                <tr key={m.id ?? i}>
                  <td style={{ fontWeight: 600 }}>{m.producto?.nombre ?? m.productoNombre ?? '—'}</td>
                  <td>
                    <span className={m.tipo === 'ENTRADA' ? 'be' : 'bs'}>{m.tipo}</span>
                  </td>
                  <td>{m.cantidad}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{fmt(m.fecha ?? m.fechaMovimiento)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}