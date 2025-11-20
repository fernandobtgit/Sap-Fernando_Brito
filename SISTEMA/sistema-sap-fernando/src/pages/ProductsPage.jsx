import React, { useEffect, useState } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api.js'
import ProductForm from '../components/ProductForm.jsx'
import ProductsTable from '../components/ProductsTable.jsx'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [editingProduct, setEditingProduct] = useState(null)

  const loadProducts = async () => {
    const data = await getProducts()
    setProducts(data)
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleSave = async (product) => {
    if (product.id) {
      await updateProduct(product.id, product)
    } else {
      await createProduct(product)
    }
    setEditingProduct(null)
    await loadProducts()
  }

  const handleDelete = async (product) => {
    if (window.confirm('Deseja realmente excluir esta ferramenta?')) {
      await deleteProduct(product.id)
      await loadProducts()
    }
  }

  return (
    <div>
      <h2 className="mb-2">Cadastro de Ferramentas</h2>
      <div className="card">
        <div className="card-title">
          {editingProduct ? 'Editar ferramenta' : 'Nova ferramenta'}
        </div>
        <ProductForm
          onSave={handleSave}
          editingProduct={editingProduct}
          onCancel={() => setEditingProduct(null)}
        />
      </div>

      <div className="card mt-3">
        <div className="card-title">Ferramentas cadastradas</div>
        <div className="form-row">
          <div className="form-group" style={{ flex: 1 }}>
            <label>Buscar ferramenta por nome (RF002)</label>
            <input
              placeholder="Digite o nome ou parte dele"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <ProductsTable
          products={products}
          search={search}
          onEdit={setEditingProduct}
          onDelete={handleDelete}
        />
      </div>
    </div>
  )
}