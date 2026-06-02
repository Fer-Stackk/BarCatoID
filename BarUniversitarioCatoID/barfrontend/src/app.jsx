import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './routes/PrivateRoute'
import MainLayout from './layouts/MainLayout'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProductosPage from './pages/ProductosPage'
import ProductoFormPage from './pages/ProductoFormPage'
import StockPage from './pages/StockPage'
import HistorialPage from './pages/HistorialPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<PrivateRoute><MainLayout /></PrivateRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard"            element={<DashboardPage />} />
            <Route path="productos"            element={<ProductosPage />} />
            <Route path="productos/nuevo"      element={<ProductoFormPage />} />
            <Route path="productos/editar/:id" element={<ProductoFormPage />} />
            <Route path="stock"                element={<StockPage />} />
            <Route path="historial"            element={<HistorialPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}