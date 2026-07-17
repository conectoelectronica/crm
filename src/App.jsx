import React, { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import ClientDetail from './pages/ClientDetail'
import Agenda from './pages/Agenda'
import Movements from './pages/Movements'
import Teams from './pages/Teams'
import Trabajos from './pages/Trabajos'
import TrabajoDetail from './pages/TrabajoDetail'

const initialClientes = [
  {
    id: 1,
    nombre: 'María López',
    empresa: 'Nexa Studio',
    equipo: 'Equipo A',
    estado: 'En progreso',
    contacto: 'maria@nexa.com',
  },
  {
    id: 2,
    nombre: 'Carlos Ruiz',
    empresa: 'Andes Lab',
    equipo: 'Equipo B',
    estado: 'Pendiente',
    contacto: 'carlos@andeslab.com',
  },
]

const initialAgenda = [
  { id: 1, titulo: 'Revisión de equipo', cliente: 'Nexa Studio', equipo: 'Equipo A', fecha: 'Hoy 10:30' },
  { id: 2, titulo: 'Entrega de servicio', cliente: 'Andes Lab', equipo: 'Equipo B', fecha: 'Mañana 14:00' },
]

const initialMovimientos = [
  { id: 1, tipo: 'Ingreso', concepto: 'Servicio mensual', monto: 1800, fecha: '2026-07-16', cliente: 'Nexa Studio' },
  { id: 2, tipo: 'Gasto', concepto: 'Repuestos', monto: 320, fecha: '2026-07-15', cliente: 'Andes Lab' },
]

const initialTrabajos = [
  {
    id: 1,
    nombre: 'Mantenimiento de flota',
    cliente: 'Nexa Studio',
    estado: 'En curso',
    presupuestoEstimado: 4200,
    materiales: 1200,
    tiempo: 900,
    movilidad: 300,
    utilidades: 150,
    impuestos: 50,
    gastoReal: 2600,
    fechaEntrega: '2026-08-05',
  },
  {
    id: 2,
    nombre: 'Instalación de red',
    cliente: 'Andes Lab',
    estado: 'Pendiente',
    presupuestoEstimado: 3200,
    materiales: 1400,
    tiempo: 800,
    movilidad: 200,
    utilidades: 0,
    impuestos: 0,
    gastoReal: 2400,
    fechaEntrega: '2026-07-25',
  },
]

const loadFromStorage = (key, fallback) => {
  if (typeof window === 'undefined') return fallback
  const raw = localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function App() {
  const [clientes, setClientes] = useState(() => loadFromStorage('crm-clientes', initialClientes))
  const [agenda, setAgenda] = useState(() => loadFromStorage('crm-agenda', initialAgenda))
  const [movimientos, setMovimientos] = useState(() => loadFromStorage('crm-movimientos', initialMovimientos))
  const [trabajos, setTrabajos] = useState(() => loadFromStorage('crm-trabajos', initialTrabajos))

  const equipos = useMemo(() => {
    const mapa = new Map()
    clientes.forEach((cliente) => {
      const actual = mapa.get(cliente.equipo) || 0
      mapa.set(cliente.equipo, actual + 1)
    })
    return Array.from(mapa.entries()).map(([equipo, cantidad]) => ({ equipo, cantidad }))
  }, [clientes])

  const resumen = useMemo(() => {
    const ingresos = movimientos.filter((item) => item.tipo === 'Ingreso').reduce((acc, item) => acc + item.monto, 0)
    const gastos = movimientos.filter((item) => item.tipo === 'Gasto').reduce((acc, item) => acc + item.monto, 0)
    return { ingresos, gastos, balance: ingresos - gastos }
  }, [movimientos])

  const presupuesto = useMemo(() => {
    const estimado = trabajos.reduce((acc, item) => acc + item.presupuestoEstimado, 0)
    const real = trabajos.reduce((acc, item) => acc + item.gastoReal, 0)
    return { estimado, real, margen: estimado - real }
  }, [trabajos])

  const handleAddCliente = (nuevo) => setClientes((prev) => [nuevo, ...prev])
  const handleAddAgenda = (nuevo) => setAgenda((prev) => [nuevo, ...prev])
  const handleAddMovimiento = (nuevo) => setMovimientos((prev) => [nuevo, ...prev])
  const handleAddTrabajo = (nuevo) => setTrabajos((prev) => [nuevo, ...prev])
  const handleUpdateCliente = (actualizado) => setClientes((prev) => prev.map((cliente) => (cliente.id === actualizado.id ? actualizado : cliente)))
  const handleUpdateTrabajo = (actualizado) => setTrabajos((prev) => prev.map((trabajo) => (trabajo.id === actualizado.id ? actualizado : trabajo)))

  useEffect(() => {
    localStorage.setItem('crm-clientes', JSON.stringify(clientes))
  }, [clientes])

  useEffect(() => {
    localStorage.setItem('crm-agenda', JSON.stringify(agenda))
  }, [agenda])

  useEffect(() => {
    localStorage.setItem('crm-movimientos', JSON.stringify(movimientos))
  }, [movimientos])

  useEffect(() => {
    localStorage.setItem('crm-trabajos', JSON.stringify(trabajos))
  }, [trabajos])

  return (
    <BrowserRouter>
      <div className="crm-shell">
        <aside className="sidebar">
          <div>
            <h2>CRM Repair</h2>
            <p>Gestión de clientes, agenda y operaciones</p>
          </div>
          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/clientes">Clientes</Link>
            <Link to="/agenda">Agenda</Link>
            <Link to="/trabajos">Trabajos</Link>
            <Link to="/gastos">Gastos</Link>
            <Link to="/ingresos">Ingresos</Link>
            <Link to="/equipos">Equipos</Link>
          </nav>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard clientes={clientes} agenda={agenda} movimientos={movimientos} resumen={resumen} equipos={equipos} trabajos={trabajos} presupuesto={presupuesto} />} />
            <Route path="/clientes" element={<Clients clientes={clientes} onAddCliente={handleAddCliente} />} />
            <Route path="/clientes/:clienteNombre" element={<ClientDetail clientes={clientes} trabajos={trabajos} movimientos={movimientos} onUpdateCliente={handleUpdateCliente} />} />
            <Route path="/agenda" element={<Agenda agenda={agenda} clientes={clientes} onAddAgenda={handleAddAgenda} />} />
            <Route path="/trabajos" element={<Trabajos trabajos={trabajos} clientes={clientes} onAddTrabajo={handleAddTrabajo} />} />
            <Route path="/trabajo/:trabajoId" element={<TrabajoDetail trabajos={trabajos} movimientos={movimientos} onUpdateTrabajo={handleUpdateTrabajo} />} />
            <Route path="/gastos" element={<Movements movimientos={movimientos.filter((item) => item.tipo === 'Gasto')} clientes={clientes} title="Gastos" subtitle="Control de gastos" onAddMovimiento={handleAddMovimiento} />} />
            <Route path="/ingresos" element={<Movements movimientos={movimientos.filter((item) => item.tipo === 'Ingreso')} clientes={clientes} title="Ingresos" subtitle="Control de ingresos" onAddMovimiento={handleAddMovimiento} />} />
            <Route path="/equipos" element={<Teams clientes={clientes} trabajos={trabajos} movimientos={movimientos} />} />
            <Route path="*" element={<Dashboard clientes={clientes} agenda={agenda} movimientos={movimientos} resumen={resumen} equipos={equipos} trabajos={trabajos} presupuesto={presupuesto} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App

