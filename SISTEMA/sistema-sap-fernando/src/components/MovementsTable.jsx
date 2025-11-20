import React from 'react'

export default function MovementsTable({ movements, products }) {
  const getProductName = (id) => {
    const p = products.find((x) => x.id === id)
    return p ? p.name : 'Ferramenta removida'
  }

  const formatDate = (iso) => {
    if (!iso) return '-'
    const d = new Date(iso)
    return d.toLocaleString('pt-BR')
  }

  return (
    <div className="mt-3">
      <table className="table">
        <thead>
          <tr>
            <th>Data</th>
            <th>Ferramenta</th>
            <th>Tipo</th>
            <th className="text-right">Qtd.</th>
            <th>Usuário</th>
            <th className="text-right">Estoque anterior</th>
            <th className="text-right">Estoque após</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((m) => (
            <tr key={m.id}>
              <td>{formatDate(m.date)}</td>
              <td>{getProductName(m.productId)}</td>
              <td>{m.type === 'entry' ? 'Entrada' : 'Saída'}</td>
              <td className="text-right">{m.quantity}</td>
              <td>{m.user}</td>
              <td className="text-right">{m.previousQuantity ?? '-'}</td>
              <td className="text-right">{m.newQuantity ?? '-'}</td>
            </tr>
          ))}
          {movements.length === 0 && (
            <tr>
              <td colSpan={7} className="text-center">
                Nenhum pedido movimentado ainda.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}