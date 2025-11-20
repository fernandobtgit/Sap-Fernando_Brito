import React, { useState, useEffect } from 'react'

export default function ProductForm({ onSave, editingProduct, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    category: '',
    headMaterial: '',
    handleMaterial: '',
    size: '',
    weight: '',
    quantity: '',
    minStock: '',
  })

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name || '',
        category: editingProduct.category || '',
        headMaterial: editingProduct.headMaterial || '',
        handleMaterial: editingProduct.handleMaterial || '',
        size: editingProduct.size || '',
        weight: editingProduct.weight ?? '',
        quantity: editingProduct.quantity ?? '',
        minStock: editingProduct.minStock ?? '',
      })
    }
  }, [editingProduct])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.minStock) {
      alert('Nome e estoque mínimo são obrigatórios.')
      return
    }

    onSave({
      ...editingProduct,
      ...form,
      weight: form.weight ? parseFloat(form.weight) : 0,
      quantity: form.quantity ? parseInt(form.quantity, 10) : 0,
      minStock: form.minStock ? parseInt(form.minStock, 10) : 0,
    })

    if (!editingProduct) {
      setForm({
        name: '',
        category: '',
        headMaterial: '',
        handleMaterial: '',
        size: '',
        weight: '',
        quantity: '',
        minStock: '',
      })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group" style={{ flex: 2 }}>
          <label>Nome da ferramenta *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ex.: Martelo cabeça aço cabo madeira"
          />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label>Categoria</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Ex.: Ferramenta de impacto"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Material da cabeça</label>
          <input
            name="headMaterial"
            value={form.headMaterial}
            onChange={handleChange}
            placeholder="Ex.: Aço"
          />
        </div>
        <div className="form-group">
          <label>Material do cabo</label>
          <input
            name="handleMaterial"
            value={form.handleMaterial}
            onChange={handleChange}
            placeholder="Ex.: Madeira, Plástico, Isolante"
          />
        </div>
        <div className="form-group">
          <label>Tamanho</label>
          <input
            name="size"
            value={form.size}
            onChange={handleChange}
            placeholder="Ex.: 25 cm, PH2"
          />
        </div>
        <div className="form-group">
          <label>Peso (kg)</label>
          <input
            name="weight"
            type="number"
            step="0.01"
            value={form.weight}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Quantidade em estoque</label>
          <input
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Estoque mínimo *</label>
          <input
            name="minStock"
            type="number"
            value={form.minStock}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row" style={{ justifyContent: 'flex-end', marginTop: '0.5rem' }}>
        {editingProduct && (
          <button
            type="button"
            className="button button-outline"
            onClick={onCancel}
            style={{ marginRight: '0.5rem' }}
          >
            Cancelar
          </button>
        )}
        <button type="submit" className="button button-primary">
          {editingProduct ? 'Salvar alterações' : 'Cadastrar ferramenta'}
        </button>
      </div>
    </form>
  )
}