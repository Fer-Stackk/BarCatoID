import api from '../api/axiosConfig'

export const getProductos = async () => {
  const res = await api.get('/api/productos')
  return res.data.data
}

export const getProducto = async (id) => {
  const res = await api.get(`/api/productos/${id}`)
  return res.data.data
}

export const createProducto = async (datos) => {
  const res = await api.post('/api/productos', datos)
  return res.data.data
}

export const updateProducto = async (id, datos) => {
  const res = await api.put(`/api/productos/${id}`, datos)
  return res.data.data
}

export const deleteProducto = async (id) => {
  const res = await api.delete(`/api/productos/${id}`)
  return res.data
}

export const getStockBajo = async () => {
  const res = await api.get('/api/productos/stock-bajo')
  return res.data.data
}