import React, { useEffect, useState } from 'react'
import {
  getProducts,
  getMovements,
  createMovement,
  getProductById,
  updateProduct,
} from '../services/api.js'
import MovementForm from '../components/MovementForm.jsx'
import MovementsTable from '../components/MovementsTable.jsx'

export default function MovementsPage() {
  const [products, setProducts] = useState([])
  const [movements, setMovements] = useState([])

  const loadAll = async () => {
    const [productsData, movementsData] = await Promise.all([
      getProducts(),
      getMovements(),
    ])
    setProducts(productsData)
    setMovements(movementsData)
  }

  useEffect(() => {
    loadAll()
  }, [])

  const handleRegisterMovement = async ({ productId, type, quantity, date }) => {
    const currentEmail = localStorage.getItem('currentEmail') || 'usuario@empresa.com'
    const product = await getProductById(productId)

    const previousQuantity = product.quantity ?? 0
    let newQuantity = previousQuantity

    if (type === 'entry') {
      newQuantity = previousQuantity + quantity
    } else {
      if (quantity > previousQuantity) {
        alert('Quantidade solicitada é maior que o estoque disponível.')
        return
      }
      newQuantity = previousQuantity - quantity
    }

    await updateProduct(productId, {
      ...product,
      quantity: newQuantity,
    })

    await createMovement({
      productId,
      type,
      quantity,
      date,
      user: currentEmail,
      previousQuantity,
      newQuantity,
    })

    await loadAll()
  }

  return (
    <div>
      <h2 className="mb-2">Pedidos / Movimentações</h2>
      <div className="card">
        <div className="card-title">Registrar pedido de entrada/saída</div>
        <MovementForm products={products} onRegister={handleRegisterMovement} />
      </div>

      <div className="card mt-3">
        <div className="card-title">Histórico de pedidos (RF006)</div>
        <MovementsTable movements={movements} products={products} />
      </div>
    </div>
  )
}