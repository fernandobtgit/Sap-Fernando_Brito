import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function HomeRedirect() {
  const navigate = useNavigate()

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
    if (isAuthenticated) {
      navigate('/dashboard')
    } else {
      navigate('/login')
    }
  }, [navigate])

  return (
    <div className="login-container">
      <div>Carregando...</div>
    </div>
  )
}