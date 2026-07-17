import React, { useMemo } from 'react'

export default function Teams({ clientes, trabajos, movimientos }) {
  const equipoResumen = useMemo(() => {
    const mapa = new Map()

    clientes.forEach((cliente) => {
      mapa.set(cliente.equipo, {
        equipo: cliente.equipo,
        clientes: 0,
        trabajos: 0,
        presupuestoEstimado: 0,
        gastoReal: 0,
        ingresos: 0,
        gastos: 0,
      })
    })

    clientes.forEach((cliente) => {
      const registro = mapa.get(cliente.equipo)
      if (registro) registro.clientes += 1
    })

    trabajos.forEach((trabajo) => {
      const cliente = clientes.find((c) => c.nombre === trabajo.cliente)
      if (!cliente) return
      const registro = mapa.get(cliente.equipo)
      if (registro) {
        registro.trabajos += 1
        registro.presupuestoEstimado += Number(trabajo.presupuestoEstimado || 0)
        registro.gastoReal += Number(trabajo.gastoReal || 0)
      }
    })

    movimientos.forEach((movimiento) => {
      const cliente = clientes.find((c) => c.nombre === movimiento.cliente)
      if (!cliente) return
      const registro = mapa.get(cliente.equipo)
      if (registro) {
        if (movimiento.tipo === 'Ingreso') registro.ingresos += movimiento.monto
        if (movimiento.tipo === 'Gasto') registro.gastos += movimiento.monto
      }
    })

    return Array.from(mapa.values())
  }, [clientes, trabajos, movimientos])

  const formatMoney = (value) => Number(value || 0).toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 })

  return (
    <div>
      <header className="topbar">
        <div>
          <p className="eyebrow">Equipos</p>
          <h1>Gestión de equipos técnicos</h1>
        </div>
      </header>

      <section className="card">
        <div className="section-title">
          <h3>Rentabilidad por equipo</h3>
        </div>
        <ul className="team-list">
          {equipoResumen.map((equipo) => (
            <li key={equipo.equipo}>
              <div>
                <strong>{equipo.equipo}</strong>
                <span>{equipo.clientes} clientes</span>
              </div>
              <div>
                <span>{equipo.trabajos} trabajos</span>
                <strong>{formatMoney(equipo.presupuestoEstimado - equipo.gastoReal)}</strong>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
