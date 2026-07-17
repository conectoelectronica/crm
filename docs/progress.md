# Spec de progreso - CRM MVP

## 1. Visión general
Construir una plataforma CRM escalable para gestionar clientes, recursos, trabajos, tareas y métricas operativas desde una interfaz moderna con React y Vite.

## 2. Objetivos del MVP
- Gestionar clientes
- Gestionar recursos
- Gestionar trabajos
- Mostrar un dashboard inicial
- Preparar la arquitectura para crecer con módulos adicionales

## 3. Alcance inicial
- Autenticación básica
- CRUD de clientes
- CRUD de trabajos
- CRUD de recursos
- Persistencia local o backend futuro
- Diseño modular y escalable

## 4. Estructura recomendada
- components/: UI reutilizable
- pages/: pantallas de negocio
- hooks/: lógica reutilizable
- services/: integración con APIs
- context/: estado global
- styles/: tema y estilos

## 5. Metodología de trabajo
- Desarrollo por módulos
- Documentación por cada fase
- Revisión de cambios y pruebas continuas
- Escalabilidad como criterio de diseño

## 6. Próximos hitos
1. Definir rutas y navegación
2. Crear layout base y tema visual
3. Implementar módulo de clientes
4. Implementar módulo de trabajos
5. Integrar estado global y persistencia

## 7. Notas de decisión
- Se iniciará con React + Vite para un arranque rápido
- Se priorizará una arquitectura limpia y modular
- El proyecto debe permitir añadir módulos sin reescribir la base

## 8. Estado actual
- [x] Cliente como entidad principal
- [x] Trabajos generados a partir del cliente
- [x] Presupuesto con desglose de materiales, tiempo y movilidad
- [x] Utilidades e impuestos opcionales en presupuesto
- [x] Resumen de ingresos y gastos por cliente
- [x] Filtro de ganancias por rango de fechas
- [x] Persistencia local para clientes, agenda, movimientos y trabajos
- [x] Filtros de trabajos por cliente, estado y fecha implementados
- [x] Vista específica de cliente con filtros avanzados y métricas
- [x] Reporte de rentabilidad por equipo
- [x] Movimientos con selección de cliente existente
- [x] Agenda vinculada a clientes existentes

## 9. Próximos pasos
1. Añadir edición de clientes y trabajos desde las vistas
2. Implementar alertas de desviación de presupuesto
3. Agregar comparativa de presupuesto estimado vs real por período
4. Añadir reporte de rentabilidad por equipo y cliente con intervalos de fecha
5. Preparar el backend o API para relevar la persistencia local
