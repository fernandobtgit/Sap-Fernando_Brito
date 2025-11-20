import React, { useEffect, useState } from 'react'
import { getProducts, getMovements } from '../services/api.js'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalMovements: 0,
    lowStock: 0,
  })

  useEffect(() => {
    async function load() {
      const [products, movements] = await Promise.all([
        getProducts(),
        getMovements(),
      ])

      const lowStock = products.filter(
        (p) => p.quantity <= p.minStock
      ).length

      setStats({
        totalProducts: products.length,
        totalMovements: movements.length,
        lowStock,
      })
    }
    load()
  }, [])

  return (
    <div>
      <h2 className="mb-2">Dashboard</h2>
      <div className="grid grid-3">
        <div className="card">
          <div className="card-title">Ferramentas cadastradas</div>
          <div style={{ fontSize: '1.7rem', fontWeight: '700' }}>
            {stats.totalProducts}
          </div>
        </div>
        <div className="card">
          <div className="card-title">Pedidos / movimentações</div>
          <div style={{ fontSize: '1.7rem', fontWeight: '700' }}>
            {stats.totalMovements}
          </div>
        </div>
        <div className="card">
          <div className="card-title">Ferramentas com estoque crítico</div>
          <div style={{ fontSize: '1.7rem', fontWeight: '700' }}>
            {stats.lowStock}
          </div>
        </div>
      </div>
      <p className="mt-3" style={{ fontSize: '0.9rem', color: '#6b7280' }}>
        Use o menu lateral para cadastrar ferramentas (RF001, RF002), registrar pedidos
        e movimentações (RF006), acompanhar alertas de estoque mínimo (RF004) e gerenciar
        usuários (RF005).
      </p>
    </div>
  )
}