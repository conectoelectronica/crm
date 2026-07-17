# Especificaciones de negocio - CRM Repair

## Visión del negocio
La plataforma CRM está diseñada para gestionar clientes, trabajos y presupuestos en una empresa de reparación y mantenimiento. El cliente es el nodo principal: todos los trabajos y presupuestos se vinculan a un cliente.

## Flujo principal
1. Cliente
2. Trabajo asociado al cliente
3. Presupuesto del trabajo
4. Costos del presupuesto
   - Materiales
   - Tiempo
   - Movilidad
   - Utilidades (opcional)
   - Impuestos (opcional)
5. Ingresos y gastos por cliente, acumulados de todos los trabajos
6. Filtrado de resultados por cliente, fecha, estado y rango de ganancias

## Reglas de negocio clave
- Un cliente puede tener múltiples trabajos.
- Cada trabajo debe tener:
  - nombre del trabajo
  - cliente asociado
  - estado (Pendiente / En curso / Finalizado)
  - presupuesto estimado
  - gastos desglosados por materiales, tiempo y movilidad
  - utilidades e impuestos opcionales
  - costo real calculado como suma de todas las partidas de gasto
  - fecha de entrega
- El presupuesto real se calcula automáticamente y debe reflejar costes reales del trabajo.
- Los ingresos y gastos deben poder agruparse por cliente y por rango de fechas.
- El Dashboard debe mostrar:
  - ingresos totales
  - gastos totales
  - balance general
  - presupuesto estimado total
  - gasto real total
  - margen total
  - filtro de cliente y fecha para ver ganancias filtradas
- Cada cliente debe tener una vista detallada con:
  - métricas de ingresos y gastos
  - balance por cliente
  - trabajos asociados
  - movimientos asociados

## Cambios aplicados
- [x] Cliente como entidad principal
- [x] Trabajos generados a partir del cliente
- [x] Presupuesto con desglose de materiales, tiempo y movilidad
- [x] Utilidades e impuestos opcionales en presupuesto
- [x] Resumen de ingresos y gastos por cliente
- [x] Filtro de ganancias por rango de fechas
- [x] Persistencia local para clientes, agenda, movimientos y trabajos
- [x] Filtros de trabajos por cliente, estado y fecha implementados
- [x] Vista específica de cliente con trabajos y métricas
- [x] Panel de trabajo detallado con partidas y movimientos relacionados
- [x] Movimientos con selección de cliente y agenda vinculada a clientes existentes
- [x] Vista de cliente con filtros avanzados por estado y fecha
- [x] Reporte de rentabilidad por equipo

## Pendientes de negocio
- [ ] Gestión de estados de trabajo y alertas de desviación presupuestaria
- [ ] Comparativa de presupuesto estimado vs real por período
