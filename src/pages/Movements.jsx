import React, { useState } from 'react'

export default function Movements({ movimientos, clientes, title, subtitle, onAddMovimiento }) {
  const defaultCliente = clientes?.[0]?.nombre || ''
  const [form, setForm] = useState({ tipo: title === 'Gastos' ? 'Gasto' : 'Ingreso', concepto: '', monto: '', fecha: '', cliente: defaultCliente })

  const formatMoney = (value) => Number(value || 0).toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 })

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.concepto || !form.monto || !form.fecha || !form.cliente) return
    onAddMovimiento({ id: Date.now(), ...form, monto: Number(form.monto) })
    setForm({ tipo: title === 'Gastos' ? 'Gasto' : 'Ingreso', concepto: '', monto: '', fecha: '', cliente: defaultCliente })
  }

  return (
    <div>
      <header className="topbar">
        <div>
          <p className="eyebrow">{title}</p>
          <h1>{subtitle}</h1>
        </div>
      </header>

      <section className="card">
        <div className="section-title">
          <h3>Registrar {title.toLowerCase()}</h3>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Concepto
            <input value={form.concepto} onChange={(event) => setForm({ ...form, concepto: event.target.value })} placeholder="Descripción" />
          </label>
          <label>
            Cliente
            {clientes?.length ? (
              <select value={form.cliente} onChange={(event) => setForm({ ...form, cliente: event.target.value })}>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.nombre}>{cliente.nombre}</option>
                ))}
              </select>
            ) : (
              <input value={form.cliente} onChange={(event) => setForm({ ...form, cliente: event.target.value })} placeholder="Cliente asociado" />
            )}
          </label>
          <label>
            Monto
            <input type="number" value={form.monto} onChange={(event) => setForm({ ...form, monto: event.target.value })} placeholder="0" />
          </label>
          <label>
            Fecha
            <input value={form.fecha} onChange={(event) => setForm({ ...form, fecha: event.target.value })} placeholder="2026-07-16" />
          </label>
          <button type="submit">Agregar {title.toLowerCase()}</button>
        </form>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>{title} recientes</h3>
        </div>
        <ul className="list">
          {movimientos.map((item) => (
            <li key={item.id}>
              <div>
                <strong>{item.concepto}</strong>
                <p>{item.cliente}</p>
              </div>
              <span>{item.fecha}</span>
              <b>{item.tipo === 'Ingreso' ? '+' : '-'}{formatMoney(item.monto)}</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
