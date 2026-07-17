import React from 'react'
import { Link } from 'react-router-dom'

export default function Clients({ clientes, onAddCliente }) {
  return (
    <div>
      <header className="topbar">
        <div>
          <p className="eyebrow">Clientes</p>
          <h1>Listado de clientes</h1>
        </div>
      </header>

      <section className="card">
        <div className="section-title">
          <h3>Registrar cliente rápido</h3>
        </div>
        <form className="form" onSubmit={(e) => {
          e.preventDefault()
          const f = e.target
          const nuevo = {
            id: Date.now(),
            nombre: f.nombre.value,
            empresa: f.empresa.value,
            equipo: f.equipo.value,
            estado: f.estado.value,
            contacto: f.contacto.value,
          }
          onAddCliente(nuevo)
          f.reset()
        }}>
          <label>
            Nombre
            <input name="nombre" placeholder="Nombre del cliente" />
          </label>
          <label>
            Empresa
            <input name="empresa" placeholder="Empresa" />
          </label>
          <label>
            Equipo
            <select name="equipo">
              <option>Equipo A</option>
              <option>Equipo B</option>
              <option>Equipo C</option>
            </select>
          </label>
          <label>
            Contacto
            <input name="contacto" placeholder="Email o teléfono" />
          </label>
          <label>
            Estado
            <select name="estado">
              <option>Pendiente</option>
              <option>En progreso</option>
              <option>Cerrado</option>
            </select>
          </label>
          <button type="submit">Agregar cliente</button>
        </form>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Clientes registrados</h3>
        </div>
        <ul className="list">
          {clientes.map((c) => (
            <li key={c.id}>
              <div>
                <strong>
                  <Link to={`/clientes/${encodeURIComponent(c.nombre)}`}>{c.nombre}</Link>
                </strong>
                <p>{c.empresa} — {c.contacto}</p>
              </div>
              <span>{c.equipo}</span>
              <b>{c.estado}</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
