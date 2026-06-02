import React, { useEffect, useState } from 'react'
import { getStockBajo } from '../services/productService'

const S = `
  .sh1  { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 800; color: var(--red); margin-bottom: 6px; }
  .ssub { color: var(--text-muted); margin-bottom: 28px; }
  .sg   { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px,1fr)); gap: 16px; }
  .sc {
    background: white; border-radius: 14px; padding: 24px;
    box-shadow: var(--shadow-md); display: flex; flex-direction: column; gap: 12px;
    animation: fadeUp 0.3s both;
    transition: transform 180ms, box-shadow 180ms;
  }
  .sc:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
  .sc.critico { border-top: 4px solid #e53935; }
  .sc.bajo    { border-top: 4px solid #f59e0b; }
  .sc.normal  { border-top: 4px solid #2e7d32; }
  .sc-nombre { font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; }
  .sc-num { font-size: 2.2rem; font-weight: 800; line-height: 1; }
  .sc-num.critico { color: #e53935; }
  .sc-num.bajo    { color: #b45309; }
  .sc-num.normal  { color: #2e7d32; }
  .sc-lbl { font-size: var(--text-sm); color: var(--text-muted); }
  .badge-n { display: inline-block; padding: 5px 14px; border-radius: 99px; font-size: var(--text-xs); font-weight: 700; }
  .badge-n.critico { background: #fde8e8; color: #b71c1c; }
  .badge-n.bajo    { background: #fff8e1; color: #b45309; }
  .badge-n.normal  { background: #e8f5e9; color: #2e7d32; }
`

const nivel = (stock, min = 5) => {
  if (stock <= 0)        return 'critico'
  if (stock < (min || 5)) return 'bajo'
  return 'normal'
}
const labels = { critico: 'Stock critico', bajo: 'Stock bajo', normal: 'Stock normal' }

export default function StockPage() {
  const [productos, setProductos] = useState([])
  const [loading, setLoading]     = useState(true)

  useEffect(() => {
    getStockBajo()
      .then(setProductos)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <style>{S}</style>
      <h1 className="sh1">Vista de Stock</h1>
      <p className="ssub">Productos con nivel de stock reducido</p>

      {loading ? (
        <div className="sg">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="skeleton" style={{ height: 150, borderRadius: 14 }} />
          ))}
        </div>
      ) : productos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--text-muted)' }}>
          <p style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>
            Todo el stock esta en orden
          </p>
          <span>No hay productos con stock bajo en este momento.</span>
        </div>
      ) : (
        <div className="sg">
          {productos.map((p, i) => {
            const n = nivel(p.stock, p.stockMinimo)
            return (
              <div key={p.id ?? i} className={`sc ${n}`} style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="sc-nombre">{p.nombre}</div>
                <div>
                  <div className={`sc-num ${n}`}>{p.stock}</div>
                  <div className="sc-lbl">unidades en stock</div>
                </div>
                <span className={`badge-n ${n}`}>{labels[n]}</span>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}