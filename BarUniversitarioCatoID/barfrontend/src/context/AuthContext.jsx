import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null)
  const [usuario, setUsuario] = useState(null)

  const login = (nuevoToken, datosUsuario) => {
    window.__AUTH_TOKEN__ = nuevoToken
    setToken(nuevoToken)
    setUsuario(datosUsuario)
  }

  const logout = () => {
    window.__AUTH_TOKEN__ = null
    setToken(null)
    setUsuario(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        usuario,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}