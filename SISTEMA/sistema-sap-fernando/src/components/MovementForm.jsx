import React, { useState } from 'react'

export default function MovementForm({ products, onRegister }) {
  const [productId, setProductId] = useState('')
  const [type, setType] = useState('entry')
  const [quantity, setQuantity] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!productId || !quantity || !date) {
      alert('Selecione a ferramenta, informe a quantidade e a data.')
      return
    }
    const parsedQty = parseInt(quantity, 10)
    if (isNaN(parsedQty) || parsedQty <= 0) {
      alert('Quantidade inválida.')
      return
    }

    onRegister({
      productId: parseInt(productId, 10),
      type,
      quantity: parsedQty,
      date: new Date(date).toISOString(),
    })

    setQuantity('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group" style={{ flex: 2 }}>
          <label>Ferramenta</label>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
          >
            <option value="">Selecione...</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Tipo de movimentação</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="entry">Entrada</option>
            <option value="exit">Saída</option>
          </select>
        </div>
        <div className="form-group">
          <label>Quantidade</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Data</label>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>
      <div className="form-row" style={{ justifyContent: 'flex-end', marginTop: '0.5rem' }}>
        <button type="submit" className="button button-primary">
          Registrar pedido
        </button>
      </div>
    </form>
  )
}