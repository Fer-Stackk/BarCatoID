import api from '../api/axiosConfig'

export const entradaInventario = async (productoId, cantidad) => {
  const res = await api.post('/api/inventario/entrada', { productoId, cantidad })
  return res.data
}

export const salidaInventario = async (productoId, cantidad) => {
  const res = await api.post('/api/inventario/salida', { productoId, cantidad })
  return res.data
}

export const getMovimientos = async () => {
  const res = await api.get('/api/inventario/movimientos')
  return res.data.data
}