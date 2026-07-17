import React, { useMemo, useState } from 'react'

export default function Dashboard({ clientes, agenda, movimientos, resumen, equipos, presupuesto, trabajos }) {
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [clienteSeleccionado, setClienteSeleccionado] = useState('Todos')

  const parseDate = (value) => {
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
  }

  const movimientosFiltrados = useMemo(() => {
    const start = parseDate(fechaInicio)
    const end = parseDate(fechaFin)
    return movimientos.filter((item) => {
      if (clienteSeleccionado !== 'Todos' && item.cliente !== clienteSeleccionado) {
        return false
      }
      const fechaMovimiento = parseDate(item.fecha)
      if (!fechaMovimiento) return true
      if (start && fechaMovimiento < start) return false
      if (end && fechaMovimiento > end) return false
      return true
    })
  }, [movimientos, fechaInicio, fechaFin, clienteSeleccionado])

  const gananciaFiltrada = useMemo(() => {
    const ingresos = movimientosFiltrados.filter((item) => item.tipo === 'Ingreso').reduce((acc, item) => acc + item.monto, 0)
    const gastos = movimientosFiltrados.filter((item) => item.tipo === 'Gasto').reduce((acc, item) => acc + item.monto, 0)
    return { ingresos, gastos, balance: ingresos - gastos }
  }, [movimientosFiltrados])

  const resumenPorCliente = useMemo(() => {
    const mapa = new Map()

    clientes.forEach((cliente) => {
      mapa.set(cliente.nombre, {
        cliente: cliente.nombre,
        ingresos: 0,
        gastos: 0,
        trabajos: 0,
        presupuestoEstimado: 0,
        gastoReal: 0,
      })
    })

    movimientos.forEach((item) => {
      const registro = mapa.get(item.cliente) || {
        cliente: item.cliente,
        ingresos: 0,
        gastos: 0,
        trabajos: 0,
        presupuestoEstimado: 0,
        gastoReal: 0,
      }
      if (item.tipo === 'Ingreso') registro.ingresos += item.monto
      if (item.tipo === 'Gasto') registro.gastos += item.monto
      mapa.set(item.cliente, registro)
    })

    trabajos.forEach((trabajo) => {
      const registro = mapa.get(trabajo.cliente) || {
        cliente: trabajo.cliente,
        ingresos: 0,
        gastos: 0,
        trabajos: 0,
        presupuestoEstimado: 0,
        gastoReal: 0,
      }
      registro.trabajos += 1
      registro.presupuestoEstimado += trabajo.presupuestoEstimado
      registro.gastoReal += trabajo.gastoReal
      mapa.set(trabajo.cliente, registro)
    })

    return Array.from(mapa.values())
  }, [clientes, movimientos, trabajos])

  const formatMoney = (value) => value.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 })

  return (
    <>
      <header className="topbar">
        <div>
          <p className="eyebrow">Panel de operaciones</p>
          <h1>CRM para empresa de reparación y mantenimiento</h1>
        </div>
        <button type="button">+ Nueva orden</button>
      </header>

      <section className="metrics-grid">
        <article className="card highlight">
          <p>Ingresos</p>
          <h3>{formatMoney(resumen.ingresos)}</h3>
          <span>Prestaciones y servicios cobrados</span>
        </article>
        <article className="card">
          <p>Gastos</p>
          <h3>{formatMoney(resumen.gastos)}</h3>
          <span>Repuestos, movilidad y materiales</span>
        </article>
        <article className="card">
          <p>Balance</p>
          <h3>{formatMoney(resumen.balance)}</h3>
          <span>Resultado operativo del periodo</span>
        </article>
      </section>

      <section className="metrics-grid">
        <article className="card">
          <p>Presupuesto estimado</p>
          <h3>{formatMoney(presupuesto.estimado)}</h3>
          <span>Total de costos previstos</span>
        </article>
        <article className="card">
          <p>Gasto real</p>
          <h3>{formatMoney(presupuesto.real)}</h3>
          <span>Costos registrados hasta el momento</span>
        </article>
        <article className="card">
          <p>Margen</p>
          <h3>{formatMoney(presupuesto.margen)}</h3>
          <span>Diferencia entre estimado y real</span>
        </article>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Filtrar por cliente y fecha</h3>
          <span>Calcula ingresos, gastos y ganancias según el cliente y el rango</span>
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
            Fecha inicio
            <input type="date" value={fechaInicio} onChange={(event) => setFechaInicio(event.target.value)} />
          </label>
          <label>
            Fecha fin
            <input type="date" value={fechaFin} onChange={(event) => setFechaFin(event.target.value)} />
          </label>
        </div>

        <div className="metrics-grid">
          <article className="card highlight">
            <p>Ingresos filtrados</p>
            <h3>{formatMoney(gananciaFiltrada.ingresos)}</h3>
            <span>Ingresos dentro del filtro</span>
          </article>
          <article className="card">
            <p>Gastos filtrados</p>
            <h3>{formatMoney(gananciaFiltrada.gastos)}</h3>
            <span>Gastos dentro del filtro</span>
          </article>
          <article className="card">
            <p>Ganancia neta</p>
            <h3>{formatMoney(gananciaFiltrada.balance)}</h3>
            <span>Ganancia neta filtrada</span>
          </article>
        </div>
      </section>

      <section className="content-grid">
        <div className="stack">
          <article className="card">
            <div className="section-title">
              <h3>Resumen por cliente</h3>
            </div>
            <ul className="list">
              {resumenPorCliente.map((cliente) => (
                <li key={cliente.cliente}>
                  <div>
                    <strong>{cliente.cliente}</strong>
                    <p>{cliente.trabajos} trabajos</p>
                  </div>
                  <span>{formatMoney(cliente.ingresos - cliente.gastos)}</span>
                  <b>{formatMoney(cliente.presupuestoEstimado - cliente.gastoReal)}</b>
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <div className="section-title">
              <h3>Agenda</h3>
              <a href="#">Programar</a>
            </div>
            <ul className="list compact">
              {agenda.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.titulo}</strong>
                    <p>{item.cliente}</p>
                  </div>
                  <span>{item.fecha}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="stack">
          <article className="card">
            <div className="section-title">
              <h3>Equipos activos</h3>
            </div>
            <ul className="team-list">
              {equipos.map((equipo) => (
                <li key={equipo.equipo}>
                  <strong>{equipo.equipo}</strong>
                  <span>{equipo.cantidad} clientes</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <div className="section-title">
              <h3>Movimientos recientes</h3>
            </div>
            <ul className="list compact">
              {movimientos.slice(0, 5).map((m) => (
                <li key={m.id}>
                  <div>
                    <strong>{m.concepto}</strong>
                    <p>{m.cliente}</p>
                  </div>
                  <span>{m.fecha}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  )
}
