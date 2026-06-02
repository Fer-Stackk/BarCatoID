import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getProducto, createProducto, updateProducto } from '../services/productService'
import { alertExito, alertError, alertCargando } from '../utils/alerts'
import Swal from 'sweetalert2'

const S = `
  .fp { max-width: 640px; }
  .fp-h1 { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 800; color: var(--red); margin-bottom: 28px; }
  .card-f { background: white; border-radius: 14px; padding: 36px; box-shadow: var(--shadow-md); }
  .g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .fg { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }
  .fl { font-size: var(--text-base); font-weight: 600; color: var(--text); }
  .fi, .fsl, .fta {
    padding: 13px 15px; border: 2px solid #e0e0e0; border-radius: 10px;
    font-size: 1.05rem; min-height: 52px; outline: none; width: 100%;
    transition: border-color 180ms, box-shadow 180ms;
    font-family: var(--font-body);
  }
  .fta { min-height: 96px; resize: vertical; }
  .fi:focus, .fsl:focus, .fta:focus {
    border-color: var(--red); box-shadow: 0 0 0 3px rgba(196,30,58,0.10);
  }
  .fe { color: var(--red); font-size: var(--text-sm); font-weight: 500; }
  .factions { display: flex; gap: 14px; margin-top: 28px; flex-wrap: wrap; }
  .btn-save {
    flex: 1; background: var(--red); color: white; border: none; border-radius: 10px;
    padding: 15px; font-size: 1.05rem; font-weight: 700; cursor: pointer;
    min-height: 54px; font-family: var(--font-display); transition: background 170ms;
  }
  .btn-save:hover { background: var(--red-dark); }
  .btn-cancel {
    flex: 1; background: white; color: var(--text); border: 2px solid #e0e0e0;
    border-radius: 10px; padding: 15px; font-size: 1.05rem; font-weight: 600;
    cursor: pointer; min-height: 54px; transition: background 170ms;
  }
  .btn-cancel:hover { background: var(--surface-2); }
  @media (max-width: 520px) { .g2 { grid-template-columns: 1fr; } }
`

const INIT = { nombre:'', descripcion:'', categoriaNombre:'', precio:'', stock:'', stockMinimo:'', estado:'ACTIVO' }

export default function ProductoFormPage() {
  const navigate  = useNavigate()
  const { id }    = useParams()
  const editing   = !!id
  const [form, setForm]       = useState(INIT)
  const [errores, setErrores] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!editing) return
    setLoading(true)
    getProducto(id)
      .then(p => setForm({
        nombre:          p.nombre          || '',
        descripcion:     p.descripcion     || '',
        categoriaNombre: p.categoria?.nombre ?? p.categoriaNombre ?? '',
        precio:          p.precio          ?? '',
        stock:           p.stock           ?? '',
        stockMinimo:     p.stockMinimo     ?? '',
        estado:          p.estado          || 'ACTIVO',
      }))
      .catch(() => alertError('No se pudo cargar el producto.'))
      .finally(() => setLoading(false))
  }, [id])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validar = () => {
    const e = {}
    if (!form.nombre.trim())                   e.nombre = 'El nombre es obligatorio'
    if (!form.precio || Number(form.precio) <= 0) e.precio = 'El precio debe ser mayor a 0'
    if (form.stock === '' || Number(form.stock) < 0) e.stock = 'El stock no puede ser negativo'
    return e
  }

  const guardar = async (ev) => {
    ev.preventDefault()
    const e = validar()
    if (Object.keys(e).length) { setErrores(e); return }
    setErrores({})
    alertCargando('Guardando...')
    try {
      const payload = {
        ...form,
        precio:     Number(form.precio),
        stock:      Number(form.stock),
        stockMinimo: Number(form.stockMinimo || 0),
      }
      if (editing) await updateProducto(id, payload)
      else         await createProducto(payload)
      Swal.close()
      await alertExito(editing ? 'Producto actualizado correctamente.' : 'Producto guardado correctamente.')
      navigate('/productos')
    } catch (err) {
      Swal.close()
      alertError(err.response?.data?.message || 'No se pudo guardar el producto.')
    }
  }

  if (loading) return <div style={{ padding: 40, color: 'var(--text-muted)' }}>Cargando datos...</div>

  return (
    <>
      <style>{S}</style>
      <div className="fp animate-fade-up">
        <h1 className="fp-h1">{editing ? 'Editar producto' : 'Nuevo producto'}</h1>
        <div className="card-f">
          <form onSubmit={guardar} noValidate>

            <div className="fg">
              <label className="fl" htmlFor="nombre">Nombre del producto *</label>
              <input id="nombre" type="text" className="fi" placeholder="Ej: Cafe americano"
                value={form.nombre} onChange={e => set('nombre', e.target.value)} />
              {errores.nombre && <span className="fe" role="alert">{errores.nombre}</span>}
            </div>

            <div className="fg">
              <label className="fl" htmlFor="desc">Descripcion</label>
              <textarea id="desc" className="fta" placeholder="Descripcion opcional..."
                value={form.descripcion} onChange={e => set('descripcion', e.target.value)} />
            </div>

            <div className="fg">
              <label className="fl" htmlFor="cat">Categoria</label>
              <input id="cat" type="text" className="fi" placeholder="Ej: Bebidas calientes"
                value={form.categoriaNombre} onChange={e => set('categoriaNombre', e.target.value)} />
            </div>

            <div className="g2">
              <div className="fg">
                <label className="fl" htmlFor="precio">Precio *</label>
                <input id="precio" type="number" step="0.01" min="0" className="fi" placeholder="0.00"
                  value={form.precio} onChange={e => set('precio', e.target.value)} />
                {errores.precio && <span className="fe" role="alert">{errores.precio}</span>}
              </div>
              <div className="fg">
                <label className="fl" htmlFor="stock">Stock actual *</label>
                <input id="stock" type="number" min="0" className="fi" placeholder="0"
                  value={form.stock} onChange={e => set('stock', e.target.value)} />
                {errores.stock && <span className="fe" role="alert">{errores.stock}</span>}
              </div>
            </div>

            <div className="g2">
              <div className="fg">
                <label className="fl" htmlFor="smin">Stock minimo</label>
                <input id="smin" type="number" min="0" className="fi" placeholder="0"
                  value={form.stockMinimo} onChange={e => set('stockMinimo', e.target.value)} />
              </div>
              <div className="fg">
                <label className="fl" htmlFor="estado">Estado</label>
                <select id="estado" className="fsl"
                  value={form.estado} onChange={e => set('estado', e.target.value)}>
                  <option value="ACTIVO">Activo</option>
                  <option value="INACTIVO">Inactivo</option>
                </select>
              </div>
            </div>

            <div className="factions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/productos')}>Cancelar</button>
              <button type="submit" className="btn-save">{editing ? 'Actualizar producto' : 'Guardar producto'}</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}