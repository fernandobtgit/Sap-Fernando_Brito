import React from 'react'

export default function ProductsTable({ products, onEdit, onDelete, search }) {
  const term = (search || '').toLowerCase()

  const filtered = products.filter((p) => {
    const name = (p.name || '').toLowerCase()
    const category = (p.category || '').toLowerCase()
    const head = (p.headMaterial || '').toLowerCase()
    const handle = (p.handleMaterial || '').toLowerCase()
    return (
      name.includes(term) ||
      category.includes(term) ||
      head.includes(term) ||
      handle.includes(term)
    )
  })

  return (
    <div className="mt-3">
      <table className="table">
        <thead>
          <tr>
            <th>Ferramenta</th>
            <th>Categoria</th>
            <th>Materiais</th>
            <th>Tamanho</th>
            <th>Peso (kg)</th>
            <th className="text-right">Qtd.</th>
            <th className="text-right">Mín.</th>
            <th className="text-center">Status</th>
            <th className="text-right">Ações</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => {
            const isLow = p.quantity <= p.minStock
            return (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>
                  <span className="chip">
                    {p.headMaterial || '-'} / {p.handleMaterial || '-'}
                  </span>
                </td>
                <td>{p.size || '-'}</td>
                <td>{p.weight ?? '-'}</td>
                <td className="text-right">{p.quantity ?? 0}</td>
                <td className="text-right">{p.minStock ?? 0}</td>
                <td className="text-center">
                  <span className={'badge ' + (isLow ? 'badge-alert' : 'badge-ok')}>
                    {isLow ? 'Abaixo do mínimo' : 'OK'}
                  </span>
                </td>
                <td className="text-right">
                  <button
                    className="button button-outline"
                    style={{ marginRight: '0.25rem' }}
                    onClick={() => onEdit(p)}
                  >
                    Editar
                  </button>
                  <button
                    className="button button-outline"
                    onClick={() => onDelete(p)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            )
          })}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={9} className="text-center">
                Nenhuma ferramenta encontrada.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}