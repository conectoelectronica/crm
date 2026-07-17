import React, { useMemo, useState } from 'react'

export default function Agenda({ agenda, clientes, onAddAgenda }) {
  const firstCliente = clientes?.[0]?.nombre || ''
  const [form, setForm] = useState({ titulo: '', cliente: firstCliente, equipo: clientes?.[0]?.equipo || 'Equipo A', fecha: '' })

  const clienteEquipo = useMemo(() => {
    return clientes?.find((cliente) => cliente.nombre === form.cliente)?.equipo || form.equipo
  }, [clientes, form.cliente, form.equipo])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.titulo || !form.fecha || !form.cliente) return
    onAddAgenda({ id: Date.now(), ...form, equipo: clienteEquipo })
    setForm({ titulo: '', cliente: firstCliente, equipo: clientes?.[0]?.equipo || 'Equipo A', fecha: '' })
  }

  return (
    <div>
      <header className="topbar">
        <div>
          <p className="eyebrow">Agenda</p>
          <h1>Ruta y planificación</h1>
        </div>
      </header>

      <section className="card">
        <div className="section-title">
          <h3>Agregar tarea de agenda</h3>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Título
            <input value={form.titulo} onChange={(event) => setForm({ ...form, titulo: event.target.value })} placeholder="Descripción breve" />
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
              <input value={form.cliente} onChange={(event) => setForm({ ...form, cliente: event.target.value })} placeholder="Nombre del cliente" />
            )}
          </label>
          <label>
            Equipo
            <input value={clienteEquipo} readOnly />
          </label>
          <label>
            Fecha y hora
            <input value={form.fecha} onChange={(event) => setForm({ ...form, fecha: event.target.value })} placeholder="Hoy 10:30" />
          </label>
          <button type="submit">Guardar tarea</button>
        </form>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Agenda de trabajo</h3>
        </div>
        <ul className="list">
          {agenda.map((item) => (
            <li key={item.id}>
              <div>
                <strong>{item.titulo}</strong>
                <p>{item.cliente} — {item.equipo}</p>
              </div>
              <span>{item.fecha}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
