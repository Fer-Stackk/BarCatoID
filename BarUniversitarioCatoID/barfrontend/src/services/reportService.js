import api from '../api/axiosConfig'

export const getDashboard = async () => {
  const res = await api.get('/api/reportes/dashboard')

  if (!res.data.success) {
    throw new Error(res.data.message || 'No se pudo obtener la información del dashboard.')
  }

  return res.data.data
}

export const getTotalProductos = async () => {
  const res = await api.get('/api/reportes/total-productos')

  if (!res.data.success) {
    throw new Error(res.data.message || 'No se pudo obtener el total de productos.')
  }

  return res.data.data
}

export const getTotalCategorias = async () => {
  const res = await api.get('/api/reportes/total-categorias')

  if (!res.data.success) {
    throw new Error(res.data.message || 'No se pudo obtener el total de categorías.')
  }

  return res.data.data
}

export const getTotalVentasRegistradas = async () => {
  const res = await api.get('/api/reportes/total-ventas-registradas')

  if (!res.data.success) {
    throw new Error(res.data.message || 'No se pudo obtener el total de ventas registradas.')
  }

  return res.data.data
}

export const getTotalDineroVentas = async () => {
  const res = await api.get('/api/reportes/total-dinero-ventas')

  if (!res.data.success) {
    throw new Error(res.data.message || 'No se pudo obtener el total de dinero vendido.')
  }

  return res.data.data
}

export const getVentasMetodoPago = async () => {
  const res = await api.get('/api/reportes/ventas-metodo-pago')

  if (!res.data.success) {
    throw new Error(res.data.message || 'No se pudo obtener el reporte por método de pago.')
  }

  return res.data.data
}

export const getStockBajoReporte = async () => {
  const res = await api.get('/api/reportes/stock-bajo')

  if (!res.data.success) {
    throw new Error(res.data.message || 'No se pudo obtener el reporte de stock bajo.')
  }

  return res.data.data
}