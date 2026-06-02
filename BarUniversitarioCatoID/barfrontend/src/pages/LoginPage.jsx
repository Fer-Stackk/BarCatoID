import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loginService } from '../services/authService'
import { alertError } from '../utils/alerts'

const S = `
  .login-page {
    min-height: 100dvh;
    display: flex;
    background: linear-gradient(135deg, #C41E3A 0%, #9B1630 55%, #6e0e21 100%);
  }

  .login-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 60px 40px;
    color: white;
    animation: fadeUp 0.5s both;
  }

  .login-brand-name {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: clamp(1.8rem, 3.5vw, 2.8rem);
    line-height: 1.15;
    margin-top: 20px;
    text-align: center;
  }

  .login-brand-sub {
    font-size: 1.05rem;
    opacity: 0.78;
    margin-top: 8px;
    text-align: center;
  }

  .login-right {
    width: 460px;
    background: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60px 48px;
    box-shadow: -6px 0 40px rgba(0,0,0,0.18);
    animation: fadeUp 0.45s 0.1s both;
  }

  .login-h1 {
    font-family: var(--font-display);
    font-size: var(--text-xl);
    font-weight: 800;
    color: var(--red);
    margin-bottom: 6px;
  }

  .login-sub {
    color: var(--text-muted);
    font-size: var(--text-base);
    margin-bottom: 36px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 24px;
  }

  .form-label {
    font-size: var(--text-base);
    font-weight: 600;
    color: var(--text);
  }

  .form-input {
    padding: 14px 16px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 1.05rem;
    min-height: 54px;
    width: 100%;
    outline: none;
    transition: border-color 180ms, box-shadow 180ms;
    font-family: var(--font-body);
  }

  .form-input:focus {
    border-color: var(--red);
    box-shadow: 0 0 0 3px rgba(196,30,58,0.11);
  }

  .form-error {
    color: var(--red);
    font-size: var(--text-sm);
    font-weight: 500;
  }

  .btn-login {
    width: 100%;
    background: var(--red);
    color: white;
    border: none;
    border-radius: 10px;
    padding: 17px;
    font-size: 1.1rem;
    font-weight: 700;
    font-family: var(--font-display);
    cursor: pointer;
    min-height: 58px;
    margin-top: 8px;
    transition: background 180ms, transform 100ms;
  }

  .btn-login:hover {
    background: var(--red-dark);
  }

  .btn-login:active {
    transform: scale(0.98);
  }

  .btn-login:disabled {
    background: #ccc;
    cursor: not-allowed;
  }

  @media (max-width: 780px) {
    .login-page {
      flex-direction: column;
    }

    .login-left {
      padding: 48px 24px 28px;
      flex: none;
    }

    .login-right {
      width: 100%;
      padding: 32px 24px 52px;
      box-shadow: none;
    }
  }
`

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({
    username: '',
    password: '',
  })

  const [errores, setErrores] = useState({})
  const [loading, setLoading] = useState(false)

  const validar = () => {
    const e = {}

    if (!form.username.trim()) {
      e.username = 'El usuario es obligatorio'
    }

    if (!form.password.trim()) {
      e.password = 'La contrasena es obligatoria'
    }

    return e
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()

    const e = validar()
    if (Object.keys(e).length > 0) {
      setErrores(e)
      return
    }

    setErrores({})
    setLoading(true)

    try {
      const resp = await loginService(form.username, form.password)

      if (resp.success && resp.data?.token) {
        login(resp.data.token, {
          id: resp.data.id,
          username: resp.data.username,
          nombreCompleto: resp.data.nombreCompleto,
        })

        navigate('/dashboard')
      } else {
        alertError(resp.message || 'Credenciales incorrectas')
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'No se pudo conectar al servidor.'

      alertError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{S}</style>

      <div className="login-page">
        <div className="login-left">
          <svg viewBox="0 0 80 80" width="84" height="84" fill="none" aria-label="Bar CatoID">
            <rect width="80" height="80" rx="20" fill="rgba(255,255,255,0.15)" />
            <path d="M14 20h18c7 0 12 3.5 12 9.5S39 39 32 39H14V20z" fill="white" />
            <path d="M14 39h19c8 0 13 3.8 13 10s-5 10-13 10H14V39z" fill="white" fillOpacity="0.72" />
            <rect x="53" y="20" width="13" height="39" rx="5" fill="white" fillOpacity="0.9" />
          </svg>

          <div className="login-brand-name">
            Bar Universitario
            <br />
            CatoID
          </div>

          <div className="login-brand-sub">
            Sistema de Gestion Administrativa
          </div>
        </div>

        <div className="login-right">
          <h1 className="login-h1">Iniciar sesion</h1>
          <p className="login-sub">Ingrese sus credenciales para continuar.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="username">Usuario</label>
              <input
                id="username"
                type="text"
                className="form-input"
                placeholder="Ingrese su usuario"
                value={form.username}
                onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
                autoComplete="username"
              />
              {errores.username && (
                <span className="form-error" role="alert">
                  {errores.username}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Contrasena</label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="Ingrese su contrasena"
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                autoComplete="current-password"
              />
              {errores.password && (
                <span className="form-error" role="alert">
                  {errores.password}
                </span>
              )}
            </div>

            <button type="submit" className="btn-login" disabled={loading}>
              {loading ? 'Verificando...' : 'Iniciar sesion'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}