import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDashboard } from '../services/reportService'

const S = `
  .dash-h1  { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 800; color: var(--red); margin-bottom: 6px; }
  .dash-sub { color: var(--text-muted); margin-bottom: 32px; }
  .kpi-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px,1fr)); gap: 18px; margin-bottom: 38px; }
  .kpi-card {
    background: white; border-radius: 14px; padding: 28px 22px;
    box-shadow: var(--shadow-md); border-top: 4px solid var(--red);
    animation: fadeUp 0.35s both;
    transition: transform 180ms, box-shadow 180ms;
  }
  .kpi-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); }
  .kpi-label { font-size: var(--text-sm); color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 10px; }
  .kpi-val   { font-family: var(--font-display); font-size: clamp(1.9rem,3.5vw,2.6rem); font-weight: 800; color: var(--red); line-height: 1; }

  .sec-title { font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; color: var(--text); margin-bottom: 16px; }
  .accesos   { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 38px; }
  .btn-acc {
    padding: 14px 28px; background: var(--red); color: white;
    border: none; border-radius: 10px; font-size: var(--text-base); font-weight: 700;
    cursor: pointer; min-height: 52px; font-family: var(--font-display);
    transition: background 170ms, transform 100ms;
  }
  .btn-acc:hover { background: var(--red-dark); }
  .btn-acc:active { transform: scale(0.97); }
  .btn-acc.out { background: white; color: var(--red); border: 2px solid var(--red); }
  .btn-acc.out:hover { background: var(--red-faint); }

  .stock-list { display: flex; flex-direction: column; gap: 10px; }
  .stock-item {
    background: white; padding: 16px 20px; border-radius: 10px;
    box-shadow: var(--shadow-sm); display: flex; justify-content: space-between;
    align-items: center; gap: 16px; border-left: 4px solid #e53935;
  }
  .stock-nombre { font-weight: 600; font-size: var(--text-base); }
  .stock-cant   { font-size: var(--text-sm); color: var(--text-muted); margin-top: 2px; }
  .badge-bajo { background: #fde8e8; color: #b71c1c; padding: 4px 12px; border-radius: 99px; font-size: var(--text-xs); font-weight: 700; white-space: nowrap; }
`

export default function DashboardPage() {
  const navigate = useNavigate()
  const [datos, setDatos]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboard()
      .then(setDatos)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const kpis = [
    { label: 'Total Productos',      valor: datos?.totalProductos ?? '—' },
    { label: 'Categorias',           valor: datos?.totalCategorias ?? '—' },
    { label: 'Ventas Registradas',   valor: datos?.totalVentas ?? '—' },
    { label: 'Dinero Vendido',       valor: datos?.totalDinero != null ? `$${Number(datos.totalDinero).toFixed(2)}` : '—' },
  ]

  return (
    <>
      <style>{S}</style>
      <h1 className="dash-h1">Inicio</h1>
      <p className="dash-sub">Resumen general del bar universitario</p>

      <div className="kpi-grid">
        {loading
          ? [1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 110, borderRadius: 14 }} />)
          : kpis.map((k, i) => (
            <div key={i} className="kpi-card" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-val">{k.valor}</div>
            </div>
          ))
        }
      </div>

      <h2 className="sec-title">Acceso rapido</h2>
      <div className="accesos">
        <button className="btn-acc"     onClick={() => navigate('/productos')}>Ver Productos</button>
        <button className="btn-acc out" onClick={() => navigate('/stock')}>Ver Stock</button>
        <button className="btn-acc out" onClick={() => navigate('/historial')}>Ver Historial</button>
      </div>

      {datos?.productosStockBajo?.length > 0 && (
        <>
          <h2 className="sec-title" style={{ color: '#b71c1c' }}>Productos con stock bajo</h2>
          <div className="stock-list">
            {datos.productosStockBajo.map((p, i) => (
              <div key={i} className="stock-item">
                <div>
                  <div className="stock-nombre">{p.nombre}</div>
                  <div className="stock-cant">Stock actual: {p.stock}</div>
                </div>
                <span className="badge-bajo">Stock bajo</span>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  )
}