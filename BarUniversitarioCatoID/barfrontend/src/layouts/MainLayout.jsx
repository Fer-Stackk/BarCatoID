import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { alertConfirmar } from '../utils/alerts'

const NAV = [
  { to: '/dashboard', label: 'Inicio'    },
  { to: '/productos', label: 'Productos' },
  { to: '/stock',     label: 'Stock'     },
  { to: '/historial', label: 'Historial' },
]

const S = `
  .layout-root { display: flex; min-height: 100dvh; }

  .sidebar {
    width: 256px; background: var(--red); min-height: 100dvh;
    display: flex; flex-direction: column;
    position: sticky; top: 0; flex-shrink: 0;
    box-shadow: 3px 0 16px rgba(0,0,0,0.15); z-index: 100;
    transition: transform 200ms cubic-bezier(0.16,1,0.3,1);
  }
  .sidebar-logo {
    padding: 28px 24px 22px;
    border-bottom: 1px solid rgba(255,255,255,0.18);
    display: flex; flex-direction: column; gap: 8px;
  }
  .logo-name {
    color: #fff; font-family: var(--font-display);
    font-size: 1.15rem; font-weight: 800; line-height: 1.2;
  }
  .logo-sub { color: rgba(255,255,255,0.65); font-size: 0.8rem; }
  .sidebar-nav {
    flex: 1; padding: 18px 12px;
    display: flex; flex-direction: column; gap: 4px;
  }
  .nav-link {
    display: flex; align-items: center; gap: 12px;
    padding: 15px 16px; border-radius: 10px; min-height: 54px;
    color: rgba(255,255,255,0.82); text-decoration: none;
    font-size: var(--text-base); font-weight: 500;
    transition: background 160ms, color 160ms;
  }
  .nav-link:hover  { background: rgba(255,255,255,0.14); color: #fff; }
  .nav-link.active { background: rgba(255,255,255,0.24); color: #fff; font-weight: 700; }
  .sidebar-footer { padding: 14px 12px 26px; }
  .btn-logout {
    width: 100%; display: flex; align-items: center; gap: 10px;
    padding: 14px 16px; min-height: 52px;
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.22);
    border-radius: 10px; color: #fff;
    font-size: var(--text-base); font-weight: 600; cursor: pointer;
    transition: background 160ms;
  }
  .btn-logout:hover { background: rgba(255,255,255,0.22); }

  .main-area { flex: 1; display: flex; flex-direction: column; min-width: 0; }
  .topbar {
    height: 66px; background: #fff;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center;
    justify-content: space-between;
    padding: 0 32px; position: sticky; top: 0; z-index: 50;
    box-shadow: var(--shadow-sm);
  }
  .topbar-title {
    font-family: var(--font-display); font-weight: 800;
    font-size: var(--text-lg); color: var(--red);
  }
  .topbar-user {
    display: flex; align-items: center; gap: 10px;
    font-size: var(--text-sm); color: var(--text-muted); font-weight: 500;
  }
  .avatar {
    width: 40px; height: 40px; border-radius: 50%;
    background: var(--red); color: #fff;
    display: flex; align-items: center; justify-content: center;
    font-weight: 800; font-size: 1rem; font-family: var(--font-display);
    flex-shrink: 0;
  }
  .page-content { flex: 1; padding: 34px 36px; }

  .menu-toggle {
    display: none; background: none; border: none;
    color: var(--red); font-size: 1.7rem; cursor: pointer;
    min-height: 48px; min-width: 48px;
    align-items: center; justify-content: center;
  }
  .overlay { display: none; }

  @media (max-width: 800px) {
    .sidebar {
      position: fixed; left: 0; top: 0; bottom: 0; z-index: 200;
      transform: translateX(-100%);
    }
    .sidebar.open { transform: translateX(0); }
    .menu-toggle { display: flex; }
    .overlay {
      display: block; position: fixed; inset: 0;
      background: rgba(0,0,0,0.45); z-index: 150;
    }
    .topbar { padding: 0 16px; }
    .page-content { padding: 20px 16px; }
  }
`

export default function MainLayout() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    const r = await alertConfirmar('¿Desea cerrar sesión?')
    if (r.isConfirmed) { logout(); navigate('/login') }
  }

  const inicial = usuario?.username?.[0]?.toUpperCase() || 'A'

  return (
    <>
      <style>{S}</style>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <div className="layout-root">
        {open && <div className="overlay" onClick={() => setOpen(false)} />}

        <aside className={`sidebar${open ? ' open' : ''}`} aria-label="Menu principal">
          <div className="sidebar-logo">
            <svg viewBox="0 0 56 56" width="52" height="52" fill="none" aria-label="Logo">
              <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.15)"/>
              <path d="M12 16h14c5 0 8 2.5 8 6.5S31 29 26 29H12V16z" fill="white"/>
              <path d="M12 29h15c5.5 0 9 2.8 9 7s-3.5 7-9 7H12V29z" fill="white" fillOpacity="0.72"/>
              <rect x="37" y="16" width="7" height="27" rx="3.5" fill="white" fillOpacity="0.9"/>
            </svg>
            <div className="logo-name">Bar CatoID</div>
            <div className="logo-sub">Panel Administrativo</div>
          </div>

          <nav className="sidebar-nav">
            {NAV.map(({ to, label }) => (
              <NavLink key={to} to={to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button className="btn-logout" onClick={handleLogout}>
              Cerrar sesion
            </button>
          </div>
        </aside>

        <div className="main-area">
          <header className="topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Abrir menu">
                &#9776;
              </button>
              <span className="topbar-title">Bar Universitario CatoID</span>
            </div>
            <div className="topbar-user">
              <div className="avatar">{inicial}</div>
              <span>{usuario?.username || 'Administrador'}</span>
            </div>
          </header>

          <main className="page-content" id="contenido">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  )
}