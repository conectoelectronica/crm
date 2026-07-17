import React, { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function TrabajoDetail({ trabajos, movimientos, onUpdateTrabajo }) {
  const { trabajoId } = useParams()
  const trabajo = trabajos.find((item) => String(item.id) === trabajoId)
  const [trabajoData, setTrabajoData] = useState(trabajo)

  useEffect(() => {
    setTrabajoData(trabajo)
  }, [trabajo])

  const movimientosTrabajo = useMemo(
    () => movimientos.filter((movimiento) => movimiento.cliente === trabajo?.cliente),
    [movimientos, trabajo],
  )

  const formatMoney = (value) => value.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 })

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!trabajoData) return
    const materiales = Number(trabajoData.materiales) || 0
    const tiempo = Number(trabajoData.tiempo) || 0
    const movilidad = Number(trabajoData.movilidad) || 0
    const utilidades = Number(trabajoData.utilidades) || 0
    const impuestos = Number(trabajoData.impuestos) || 0
    const gastoReal = materiales + tiempo + movilidad + utilidades + impuestos

    onUpdateTrabajo({
      ...trabajoData,
      presupuestoEstimado: Number(trabajoData.presupuestoEstimado) || 0,
      materiales,
      tiempo,
      movilidad,
      utilidades,
      impuestos,
      gastoReal,
    })
  }

  if (!trabajo) {
    return (
      <div>
        <header className="topbar">
          <div>
            <p className="eyebrow">Trabajo no encontrado</p>
            <h1>Detalle de trabajo</h1>
          </div>
        </header>
        <Link to="/trabajos">Volver a trabajos</Link>
      </div>
    )
  }

  return (
    <div>
      <header className="topbar">
        <div>
          <p className="eyebrow">Trabajo</p>
          <h1>{trabajo.nombre}</h1>
          <p>{trabajo.cliente}</p>
        </div>
      </header>

      <section className="metrics-grid">
        <article className="card">
          <p>Presupuesto estimado</p>
          <h3>{formatMoney(trabajo.presupuestoEstimado)}</h3>
        </article>
        <article className="card">
          <p>Gasto real</p>
          <h3>{formatMoney(trabajo.gastoReal)}</h3>
        </article>
        <article className="card">
          <p>Margen</p>
          <h3>{formatMoney(trabajo.presupuestoEstimado - trabajo.gastoReal)}</h3>
        </article>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Editar trabajo</h3>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Estado
            <select value={trabajoData?.estado || ''} onChange={(event) => setTrabajoData({ ...trabajoData, estado: event.target.value })}>
              <option>Pendiente</option>
              <option>En curso</option>
              <option>Finalizado</option>
            </select>
          </label>
          <label>
            Presupuesto estimado
            <input type="number" value={trabajoData?.presupuestoEstimado || ''} onChange={(event) => setTrabajoData({ ...trabajoData, presupuestoEstimado: event.target.value })} />
          </label>
          <label>
            Materiales
            <input type="number" value={trabajoData?.materiales || ''} onChange={(event) => setTrabajoData({ ...trabajoData, materiales: event.target.value })} />
          </label>
          <label>
            Tiempo
            <input type="number" value={trabajoData?.tiempo || ''} onChange={(event) => setTrabajoData({ ...trabajoData, tiempo: event.target.value })} />
          </label>
          <label>
            Movilidad
            <input type="number" value={trabajoData?.movilidad || ''} onChange={(event) => setTrabajoData({ ...trabajoData, movilidad: event.target.value })} />
          </label>
          <label>
            Utilidades
            <input type="number" value={trabajoData?.utilidades || ''} onChange={(event) => setTrabajoData({ ...trabajoData, utilidades: event.target.value })} />
          </label>
          <label>
            Impuestos
            <input type="number" value={trabajoData?.impuestos || ''} onChange={(event) => setTrabajoData({ ...trabajoData, impuestos: event.target.value })} />
          </label>
          <label>
            Fecha de entrega
            <input value={trabajoData?.fechaEntrega || ''} onChange={(event) => setTrabajoData({ ...trabajoData, fechaEntrega: event.target.value })} />
          </label>
          <button type="submit">Guardar cambios</button>
        </form>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Detalle de partidas</h3>
        </div>
        <ul className="list">
          <li>
            <div>
              <strong>Materiales</strong>
            </div>
            <span>{formatMoney(trabajo.materiales)}</span>
          </li>
          <li>
            <div>
              <strong>Tiempo</strong>
            </div>
            <span>{formatMoney(trabajo.tiempo)}</span>
          </li>
          <li>
            <div>
              <strong>Movilidad</strong>
            </div>
            <span>{formatMoney(trabajo.movilidad)}</span>
          </li>
          <li>
            <div>
              <strong>Utilidades</strong>
            </div>
            <span>{formatMoney(trabajo.utilidades)}</span>
          </li>
          <li>
            <div>
              <strong>Impuestos</strong>
            </div>
            <span>{formatMoney(trabajo.impuestos)}</span>
          </li>
        </ul>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Movimientos relacionados al cliente</h3>
        </div>
        <ul className="list">
          {movimientosTrabajo.map((movimiento) => (
            <li key={movimiento.id}>
              <div>
                <strong>{movimiento.concepto}</strong>
                <p>{movimiento.tipo}</p>
              </div>
              <div>
                <span>{movimiento.fecha}</span>
                <b>{formatMoney(movimiento.monto)}</b>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Link to="/trabajos">Volver a trabajos</Link>
    </div>
  )
}
