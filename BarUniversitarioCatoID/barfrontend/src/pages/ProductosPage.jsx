import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProductos, deleteProducto } from '../services/productService'
import { alertConfirmar, alertExito, alertError } from '../utils/alerts'

const S = `
  .ph { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 26px; }
  .ph-h1 { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 800; color: var(--red); }
  .btn-nuevo {
    background: var(--red); color: white; border: none; border-radius: 10px;
    padding: 13px 24px; font-size: var(--text-base); font-weight: 700;
    cursor: pointer; min-height: 50px; font-family: var(--font-display);
    transition: background 170ms;
  }
  .btn-nuevo:hover { background: var(--red-dark); }
  .search {
    padding: 12px 16px; border: 2px solid #e0e0e0; border-radius: 10px;
    font-size: var(--text-base); min-height: 50px;
    width: 100%; max-width: 380px; outline: none;
    transition: border-color 180ms; margin-bottom: 20px;
    font-family: var(--font-body);
  }
  .search:focus { border-color: var(--red); }
  .card-table { background: white; border-radius: 14px; box-shadow: var(--shadow-md); overflow-x: auto; }
  .badge { padding: 4px 13px; border-radius: 99px; font-size: var(--text-xs); font-weight: 700; white-space: nowrap; }
  .badge.activo   { background: #e8f5e9; color: #2e7d32; }
  .badge.inactivo { background: #fde8e8; color: #b71c1c; }
  .btn-e, .btn-d {
    padding: 8px 15px; border-radius: 8px; font-size: var(--text-sm);
    font-weight: 600; cursor: pointer; min-height: 38px; border: none;
    transition: background 160ms;
  }
  .btn-e { background: #fff3e0; color: #b45309; margin-right: 8px; }
  .btn-e:hover { background: #ffe0b2; }
  .btn-d { background: #fde8e8; color: #b71c1c; }
  .btn-d:hover { background: #ffcdd2; }
  .empty { text-align: center; padding: 60px 24px; color: var(--text-muted); }
  .empty p { font-size: var(--text-lg); font-weight: 600; margin-bottom: 6px; color: var(--text); }
`

export default function ProductosPage() {
  const navigate = useNavigate()
  const [productos, setProductos] = useState([])
  const [busqueda, setBusqueda]   = useState('')
  const [loading, setLoading]     = useState(true)

  const cargar = () => {
    setLoading(true)
    getProductos()
      .then(setProductos)
      .catch(() => alertError('No se pudieron cargar los productos.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { cargar() }, [])

  const filtrados = productos.filter(p =>
    p.nombre?.toLowerCase().includes(busqueda.toLowerCase())
  )

  const eliminar = async (id, nombre) => {
    const r = await alertConfirmar(`Eliminar el producto "${nombre}"?`)
    if (!r.isConfirmed) return
    try {
      await deleteProducto(id)
      alertExito('Producto eliminado correctamente.')
      cargar()
    } catch { alertError('No se pudo eliminar el producto.') }
  }

  return (
    <>
      <style>{S}</style>
      <div className="ph">
        <h1 className="ph-h1">Gestion de Productos</h1>
        <button className="btn-nuevo" onClick={() => navigate('/productos/nuevo')}>+ Nuevo producto</button>
      </div>

      <input className="search" type="search" placeholder="Buscar producto por nombre..."
        value={busqueda} onChange={e => setBusqueda(e.target.value)} aria-label="Buscar producto" />

      <div className="card-table animate-fade-up">
        {loading ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Cargando productos...</div>
        ) : filtrados.length === 0 ? (
          <div className="empty">
            <p>No se encontraron productos</p>
            <span>Use el boton "Nuevo producto" para agregar uno.</span>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nombre</th><th>Categoria</th><th>Precio</th>
                <th>Stock</th><th>Estado</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map(p => {
                const activo = p.estado === 'ACTIVO' || p.estado === true
                return (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 600 }}>{p.nombre}</td>
                    <td>{p.categoria?.nombre ?? p.categoriaNombre ?? '—'}</td>
                    <td>${Number(p.precio).toFixed(2)}</td>
                    <td>{p.stock}</td>
                    <td><span className={`badge ${activo ? 'activo' : 'inactivo'}`}>{activo ? 'Activo' : 'Inactivo'}</span></td>
                    <td>
                      <button className="btn-e" onClick={() => navigate(`/productos/editar/${p.id}`)}>Editar</button>
                      <button className="btn-d" onClick={() => eliminar(p.id, p.nombre)}>Eliminar</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}