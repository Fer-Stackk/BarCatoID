import api from '../api/axiosConfig'

export const getVentas = async () => {
  const res = await api.get('/api/ventas')
  return res.data.data
}

export const getVenta = async (id) => {
  const res = await api.get(`/api/ventas/${id}`)
  return res.data.data
}

export const createVenta = async (datos) => {
  const res = await api.post('/api/ventas', datos)
  return res.data.data
}

export const deleteVenta = async (id) => {
  const res = await api.delete(`/api/ventas/${id}`)
  return res.data
}

export const pagoMovil = async (datos) => {
  const res = await api.post('/api/pagos/movil', datos)
  return res.data.data
}

export const getPagos = async () => {
  const res = await api.get('/api/pagos')
  return res.data.data
}