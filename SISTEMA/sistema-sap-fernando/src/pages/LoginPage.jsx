import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/api.js'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Informe e-mail e senha.')
      return
    }

    try {
      const user = await login(email, password)
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('currentUser', user.name || user.email)
      localStorage.setItem('currentEmail', user.email)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Erro ao autenticar.')
    }
  }

  return (
    <div className="login-container">
      <div className="card login-card">
        <div className="login-title">Ferramentas SAP</div>
        <div className="login-subtitle">
          Sistema de avaliação prática • Prova SAP
        </div>
        {error && <div className="error-text">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>E-mail</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@empresa.com"
            />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="button button-primary" style={{ width: '100%' }}>
            Entrar
          </button>
        </form>
        <div className="mt-3" style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          <strong>Dica:</strong> e-mail <code>admin@empresa.com</code> / senha{' '}
          <code>admin123</code>
        </div>
      </div>
    </div>
  )
}