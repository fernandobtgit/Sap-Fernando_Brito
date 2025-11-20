import React, { useEffect, useState } from 'react'
import { getUsers, createUser } from '../services/api.js'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const loadUsers = async () => {
    const data = await getUsers()
    setUsers(data)
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) {
      alert('Preencha nome, e-mail e senha.')
      return
    }

    await createUser(form)
    setForm({ name: '', email: '', password: '' })
    await loadUsers()
  }

  return (
    <div>
      <h2 className="mb-2">Usuários</h2>
      <div className="card">
        <div className="card-title">Cadastro de usuário (RF005)</div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group" style={{ flex: 1 }}>
              <label>Nome</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Nome completo"
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>E-mail</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="usuario@empresa.com"
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Senha</label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Defina uma senha"
              />
            </div>
          </div>
          <div className="form-row" style={{ justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button type="submit" className="button button-primary">
              Salvar usuário
            </button>
          </div>
        </form>
      </div>

      <div className="card mt-3">
        <div className="card-title">Usuários cadastrados</div>
        <table className="table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={2} className="text-center">
                  Nenhum usuário cadastrado ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}