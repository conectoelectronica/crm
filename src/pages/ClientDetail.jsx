import React, { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ClientDetail({ clientes, trabajos, movimientos, onUpdateCliente }) {
  const { clienteNombre } = useParams()
  const cliente = clientes.find((c) => c.nombre === clienteNombre)
  const [clienteData, setClienteData] = useState(cliente || { nombre: '', empresa: '', equipo: '', estado: '', contacto: '' })
  const [estadoFiltro, setEstadoFiltro] = useState('Todos')
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')

  useEffect(() => {
    if (cliente) {
      setClienteData(cliente)
    }
  }, [cliente])

  const parseDate = (value) => {
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
  }

  const trabajosCliente = useMemo(
    () => trabajos.filter((trabajo) => trabajo.cliente === clienteNombre),
    [trabajos, clienteNombre],
  )

  const trabajosFiltro = useMemo(() => {
    const inicio = parseDate(fechaInicio)
    const fin = parseDate(fechaFin)
    return trabajosCliente.filter((trabajo) => {
      if (estadoFiltro !== 'Todos' && trabajo.estado !== estadoFiltro) {
        return false
      }
      const fechaTrabajo = parseDate(trabajo.fechaEntrega)
      if (!fechaTrabajo) return true
      if (inicio && fechaTrabajo < inicio) return false
      if (fin && fechaTrabajo > fin) return false
      return true
    })
  }, [trabajosCliente, estadoFiltro, fechaInicio, fechaFin])

  const movimientosCliente = useMemo(
    () => movimientos.filter((movimiento) => movimiento.cliente === clienteNombre),
    [movimientos, clienteNombre],
  )

  const movimientosFiltro = useMemo(() => {
    const inicio = parseDate(fechaInicio)
    const fin = parseDate(fechaFin)
    return movimientosCliente.filter((movimiento) => {
      const fechaMovimiento = parseDate(movimiento.fecha)
      if (!fechaMovimiento) return true
      if (inicio && fechaMovimiento < inicio) return false
      if (fin && fechaMovimiento > fin) return false
      return true
    })
  }, [movimientosCliente, fechaInicio, fechaFin])

  const resumenCliente = useMemo(() => {
    const ingresos = movimientosCliente.filter((item) => item.tipo === 'Ingreso').reduce((acc, item) => acc + item.monto, 0)
    const gastos = movimientosCliente.filter((item) => item.tipo === 'Gasto').reduce((acc, item) => acc + item.monto, 0)
    const presupuestoEstimado = trabajosCliente.reduce((acc, item) => acc + item.presupuestoEstimado, 0)
    const gastoReal = trabajosCliente.reduce((acc, item) => acc + item.gastoReal, 0)
    return { ingresos, gastos, balance: ingresos - gastos, presupuestoEstimado, gastoReal }
  }, [movimientosCliente, trabajosCliente])

  const resumenFiltro = useMemo(() => {
    const ingresos = movimientosFiltro.filter((item) => item.tipo === 'Ingreso').reduce((acc, item) => acc + item.monto, 0)
    const gastos = movimientosFiltro.filter((item) => item.tipo === 'Gasto').reduce((acc, item) => acc + item.monto, 0)
    return { ingresos, gastos, balance: ingresos - gastos }
  }, [movimientosFiltro])

  if (!cliente) {
    return (
      <div>
        <header className="topbar">
          <div>
            <p className="eyebrow">Cliente no encontrado</p>
            <h1>Cliente inexistente</h1>
          </div>
        </header>
        <Link to="/clientes">Volver a clientes</Link>
      </div>
    )
  }

  const formatMoney = (value) => value.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 })

  const handleUpdate = (event) => {
    event.preventDefault()
    onUpdateCliente({ ...clienteData, id: cliente.id })
  }

  return (
    <div>
      <header className="topbar">
        <div>
          <p className="eyebrow">Cliente</p>
          <h1>{cliente.nombre}</h1>
          <p>{cliente.empresa}</p>
        </div>
      </header>

      <section className="card">
        <div className="section-title">
          <h3>Actualizar cliente</h3>
        </div>
        <form className="form" onSubmit={handleUpdate}>
          <label>
            Nombre
            <input value={clienteData.nombre} onChange={(event) => setClienteData({ ...clienteData, nombre: event.target.value })} />
          </label>
          <label>
            Empresa
            <input value={clienteData.empresa} onChange={(event) => setClienteData({ ...clienteData, empresa: event.target.value })} />
          </label>
          <label>
            Equipo
            <input value={clienteData.equipo} onChange={(event) => setClienteData({ ...clienteData, equipo: event.target.value })} />
          </label>
          <label>
            Estado
            <select value={clienteData.estado} onChange={(event) => setClienteData({ ...clienteData, estado: event.target.value })}>
              <option>Pendiente</option>
              <option>En progreso</option>
              <option>Cerrado</option>
            </select>
          </label>
          <label>
            Contacto
            <input value={clienteData.contacto} onChange={(event) => setClienteData({ ...clienteData, contacto: event.target.value })} />
          </label>
          <button type="submit">Guardar cambios</button>
        </form>
      </section>

      <section className="metrics-grid">
        <article className="card highlight">
          <p>Ingresos</p>
          <h3>{formatMoney(resumenCliente.ingresos)}</h3>
        </article>
        <article className="card">
          <p>Gastos</p>
          <h3>{formatMoney(resumenCliente.gastos)}</h3>
        </article>
        <article className="card">
          <p>Balance</p>
          <h3>{formatMoney(resumenCliente.balance)}</h3>
        </article>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Filtros avanzados</h3>
          <span>Ver datos por estado y fechas</span>
        </div>
        <div className="filter-row">
          <label>
            Estado
            <select value={estadoFiltro} onChange={(event) => setEstadoFiltro(event.target.value)}>
              <option>Todos</option>
              <option>Pendiente</option>
              <option>En curso</option>
              <option>Finalizado</option>
            </select>
          </label>
          <label>
            Inicio
            <input type="date" value={fechaInicio} onChange={(event) => setFechaInicio(event.target.value)} />
          </label>
          <label>
            Fin
            <input type="date" value={fechaFin} onChange={(event) => setFechaFin(event.target.value)} />
          </label>
        </div>
        <div className="metrics-grid">
          <article className="card highlight">
            <p>Ingresos filtrados</p>
            <h3>{formatMoney(resumenFiltro.ingresos)}</h3>
          </article>
          <article className="card">
            <p>Gastos filtrados</p>
            <h3>{formatMoney(resumenFiltro.gastos)}</h3>
          </article>
          <article className="card">
            <p>Balance filtrado</p>
            <h3>{formatMoney(resumenFiltro.balance)}</h3>
          </article>
        </div>
      </section>

      <section className="metrics-grid">
        <article className="card">
          <p>Presupuesto estimado</p>
          <h3>{formatMoney(resumenCliente.presupuestoEstimado)}</h3>
        </article>
        <article className="card">
          <p>Gasto real</p>
          <h3>{formatMoney(resumenCliente.gastoReal)}</h3>
        </article>
        <article className="card">
          <p>Margen</p>
          <h3>{formatMoney(resumenCliente.presupuestoEstimado - resumenCliente.gastoReal)}</h3>
        </article>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Trabajos de {cliente.nombre}</h3>
        </div>
        <ul className="list">
          {trabajosFiltro.map((trabajo) => (
            <li key={trabajo.id}>
              <div>
                <strong>
                  <Link to={`/trabajo/${trabajo.id}`}>{trabajo.nombre}</Link>
                </strong>
                <p>{trabajo.estado}</p>
              </div>
              <div>
                <span>{trabajo.fechaEntrega}</span>
                <b>{formatMoney(trabajo.gastoReal)}</b>
              </div>
            </li>
          ))}
          {trabajosFiltro.length === 0 && <li>No hay trabajos con este filtro</li>}
        </ul>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Movimientos de {cliente.nombre}</h3>
        </div>
        <ul className="list">
          {movimientosFiltro.map((item) => (
            <li key={item.id}>
              <div>
                <strong>{item.concepto}</strong>
                <p>{item.tipo}</p>
              </div>
              <div>
                <span>{item.fecha}</span>
                <b>{formatMoney(item.monto)}</b>
              </div>
            </li>
          ))}
          {movimientosFiltro.length === 0 && <li>No hay movimientos con este filtro</li>}
        </ul>
      </section>
    </div>
  )
}
