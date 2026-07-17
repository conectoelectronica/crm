import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Trabajos({ trabajos, clientes, onAddTrabajo }) {
  const [clienteSeleccionado, setClienteSeleccionado] = useState('Todos')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [form, setForm] = useState({
    nombre: '',
    cliente: clientes.length > 0 ? clientes[0].nombre : '',
    estado: 'Pendiente',
    presupuestoEstimado: '',
    materiales: '',
    tiempo: '',
    movilidad: '',
    utilidades: '',
    impuestos: '',
    fechaEntrega: '',
  })

  const parseDate = (value) => {
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
  }

  const trabajosFiltrados = useMemo(() => {
    const inicio = parseDate(fechaInicio)
    const fin = parseDate(fechaFin)
    return trabajos.filter((trabajo) => {
      if (clienteSeleccionado !== 'Todos' && trabajo.cliente !== clienteSeleccionado) {
        return false
      }
      if (statusFilter !== 'Todos' && trabajo.estado !== statusFilter) {
        return false
      }
      const fechaTrabajo = parseDate(trabajo.fechaEntrega)
      if (!fechaTrabajo) return true
      if (inicio && fechaTrabajo < inicio) return false
      if (fin && fechaTrabajo > fin) return false
      return true
    })
  }, [trabajos, clienteSeleccionado, statusFilter, fechaInicio, fechaFin])

  const resumenFiltrado = useMemo(() => {
    return trabajosFiltrados.reduce(
      (acc, trabajo) => {
        acc.totalPresupuesto += Number(trabajo.presupuestoEstimado || 0)
        acc.totalGasto += Number(trabajo.gastoReal || 0)
        return acc
      },
      { totalPresupuesto: 0, totalGasto: 0 },
    )
  }, [trabajosFiltrados])

  const formatNumber = (value) => Number(value || 0).toLocaleString('es-ES')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.nombre || !form.cliente || !form.presupuestoEstimado || !form.fechaEntrega) return

    const materiales = Number(form.materiales) || 0
    const tiempo = Number(form.tiempo) || 0
    const movilidad = Number(form.movilidad) || 0
    const utilidades = Number(form.utilidades) || 0
    const impuestos = Number(form.impuestos) || 0
    const gastoReal = materiales + tiempo + movilidad + utilidades + impuestos

    onAddTrabajo({
      id: Date.now(),
      nombre: form.nombre,
      cliente: form.cliente,
      estado: form.estado,
      presupuestoEstimado: Number(form.presupuestoEstimado),
      materiales,
      tiempo,
      movilidad,
      utilidades,
      impuestos,
      gastoReal,
      fechaEntrega: form.fechaEntrega,
    })

    setForm({
      nombre: '',
      cliente: '',
      estado: 'Pendiente',
      presupuestoEstimado: '',
      materiales: '',
      tiempo: '',
      movilidad: '',
      utilidades: '',
      impuestos: '',
      fechaEntrega: '',
    })
  }

  return (
    <div>
      <header className="topbar">
        <div>
          <p className="eyebrow">Trabajos</p>
          <h1>Gestión de proyectos y presupuestos</h1>
        </div>
      </header>

      <section className="card">
        <div className="section-title">
          <h3>Filtrar trabajos</h3>
        </div>
        <div className="filter-row">
          <label>
            Cliente
            <select value={clienteSeleccionado} onChange={(event) => setClienteSeleccionado(event.target.value)}>
              <option>Todos</option>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.nombre}>{cliente.nombre}</option>
              ))}
            </select>
          </label>
          <label>
            Estado
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option>Todos</option>
              <option>Pendiente</option>
              <option>En curso</option>
              <option>Finalizado</option>
            </select>
          </label>
          <label>
            Fecha inicio
            <input type="date" value={fechaInicio} onChange={(event) => setFechaInicio(event.target.value)} />
          </label>
          <label>
            Fecha fin
            <input type="date" value={fechaFin} onChange={(event) => setFechaFin(event.target.value)} />
          </label>
        </div>
        <div className="metrics-grid">
          <article className="card">
            <p>Trabajos listados</p>
            <h3>{trabajosFiltrados.length}</h3>
          </article>
          <article className="card">
            <p>Presupuesto total</p>
            <h3>{resumenFiltrado.totalPresupuesto.toLocaleString('es-ES')} €</h3>
          </article>
          <article className="card">
            <p>Costo real total</p>
            <h3>{resumenFiltrado.totalGasto.toLocaleString('es-ES')} €</h3>
          </article>
        </div>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Nuevo trabajo</h3>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Nombre del trabajo
            <input value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} placeholder="Solicitud o proyecto" />
          </label>
          <label>
            Cliente
            <select value={form.cliente} onChange={(event) => setForm({ ...form, cliente: event.target.value })}>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.nombre}>{cliente.nombre}</option>
              ))}
            </select>
          </label>
          <label>
            Estado
            <select value={form.estado} onChange={(event) => setForm({ ...form, estado: event.target.value })}>
              <option>Pendiente</option>
              <option>En curso</option>
              <option>Finalizado</option>
            </select>
          </label>
          <label>
            Presupuesto estimado
            <input type="number" value={form.presupuestoEstimado} onChange={(event) => setForm({ ...form, presupuestoEstimado: event.target.value })} placeholder="0" />
          </label>
          <label>
            Materiales
            <input type="number" value={form.materiales} onChange={(event) => setForm({ ...form, materiales: event.target.value })} placeholder="0" />
          </label>
          <label>
            Tiempo
            <input type="number" value={form.tiempo} onChange={(event) => setForm({ ...form, tiempo: event.target.value })} placeholder="0" />
          </label>
          <label>
            Movilidad
            <input type="number" value={form.movilidad} onChange={(event) => setForm({ ...form, movilidad: event.target.value })} placeholder="0" />
          </label>
          <label>
            Utilidades (opcional)
            <input type="number" value={form.utilidades} onChange={(event) => setForm({ ...form, utilidades: event.target.value })} placeholder="0" />
          </label>
          <label>
            Impuestos (opcional)
            <input type="number" value={form.impuestos} onChange={(event) => setForm({ ...form, impuestos: event.target.value })} placeholder="0" />
          </label>
          <label>
            Fecha de entrega
            <input value={form.fechaEntrega} onChange={(event) => setForm({ ...form, fechaEntrega: event.target.value })} placeholder="2026-08-12" />
          </label>
          <button type="submit">Agregar trabajo</button>
        </form>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Trabajos activos</h3>
        </div>
        <ul className="list">
          {trabajosFiltrados.map((trabajo) => (
            <li key={trabajo.id}>
              <div>
                <strong>
                  <Link to={`/trabajo/${trabajo.id}`}>{trabajo.nombre}</Link>
                </strong>
                <p>{trabajo.cliente} — {trabajo.estado}</p>
                <small>{`Materiales: ${formatNumber(trabajo.materiales)} · Tiempo: ${formatNumber(trabajo.tiempo)} · Movilidad: ${formatNumber(trabajo.movilidad)}`}</small>
                <small>{`Utilidades: ${formatNumber(trabajo.utilidades)} · Impuestos: ${formatNumber(trabajo.impuestos)}`}</small>
              </div>
              <div>
                <span>{trabajo.fechaEntrega}</span>
                <div>
                  <b>{`Presupuesto ${formatNumber(trabajo.presupuestoEstimado)}`}</b>
                  <p>{`Costo total ${formatNumber(trabajo.gastoReal)}`}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
