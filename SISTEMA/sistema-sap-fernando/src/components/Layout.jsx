import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function Layout({ children }) {
  const navigate = useNavigate()
  const currentUser = localStorage.getItem('currentUser') || 'Usuário'

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('currentUser')
    localStorage.removeItem('currentEmail')
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="sidebar-title">Ferramentas SAP</div>
          <div className="sidebar-subtitle">
            Analista: Fernando de Brito Martins
          </div>
        </div>
        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            <span>Dashboard</span>
          </NavLink>
          <NavLink
            to="/ferramentas"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            <span>Cadastro de Ferramentas</span>
          </NavLink>
          <NavLink
            to="/pedidos"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            <span>Pedidos / Movimentações</span>
          </NavLink>
          <NavLink
            to="/alertas"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            <span>Alertas de Estoque</span>
          </NavLink>
          <NavLink
            to="/usuarios"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            <span>Usuários</span>
          </NavLink>
        </nav>
      </aside>
      <main className="app-main">
        <header className="app-header">
          <div>
            <h1>Sistema de Gestão de Ferramentas</h1>
            <div className="app-header-meta">
              Prova SAP • Data: 19/11/2025
            </div>
          </div>
          <div className="app-header-user">
            <span>{currentUser}</span>
            <button className="button button-outline" onClick={handleLogout}>
              Sair
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}