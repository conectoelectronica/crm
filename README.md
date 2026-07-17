# CRM MVP - Progreso del desarrollo

## Objetivo general
Construir una CRM escalable para gestionar clientes, recursos, trabajos y tareas desde una base sólida con Vite + React.

## Fase 1 - Inicialización
- [x] Verificar entorno con Node.js
- [x] Instalar herramientas necesarias
- [x] Crear proyecto base con Vite React
- [x] Estructurar carpeta inicial del proyecto

## Estructura propuesta
- src/components/: componentes reutilizables
- src/pages/: vistas principales de la aplicación
- src/hooks/: lógica reutilizable
- src/services/: integración con APIs o backend
- src/context/: estado global de la app
- src/styles/: estilos y temas

## Alcance inicial del MVP
1. Gestión de clientes
2. Gestión de recursos
3. Gestión de trabajos
4. Dashboard general
5. Autenticación básica
6. Persistencia de datos
7. Seguimiento de presupuesto
8. Historial de tareas y estados

## Módulos recomendados para la CRM
- Clientes: información corporativa, contacto, historial y estado comercial
- Recursos: personas, equipos, disponibilidad y asignación
- Trabajos: proyectos, fases, tareas, tiempos y prioridades
- Presupuesto: estimación, gasto real, margen y alertas
- Reportes: indicadores de avance, rendimiento y cumplimiento
- Configuración: roles, permisos, plantillas y automatizaciones

## Requisitos funcionales clave
- Crear, editar y cerrar clientes
- Asignar recursos a trabajos
- Registrar avances y tareas por proyecto
- Controlar presupuesto por trabajo o cliente
- Visualizar indicadores clave de negocio
- Mantener trazabilidad de decisiones y cambios

## Aspectos de negocio importantes
- Presupuesto estimado y real
- Margen de beneficio por proyecto
- Riesgos y alertas de desviación
- Facturación y pagos pendientes
- Prioridades, plazos y responsables
- Seguimiento de SLA o acuerdos comerciales
- Agenda operativa de visitas, reparaciones y entregas
- Gastos e ingresos registrados por cliente, servicio o equipo
- Clientes asociados a un equipo técnico para trazabilidad y reparto de carga

## Metodología de desarrollo
- Desarrollo incremental por módulos
- Documentación continua en este archivo
- Separación de responsabilidades
- Preparación para escalabilidad futura
- Diseño orientado a negocio y operación

## Próximos pasos
- Definir arquitectura de rutas
- Crear diseño base de la interfaz
- Implementar módulo de clientes
- Implementar módulo de trabajos
- Integrar estado global
- Añadir vista de presupuesto y seguimiento
- Añadir flujo cliente → trabajo → presupuesto → costos
- Añadir resumen de ingresos/gastos por cliente
- Añadir filtro de ganancias por fecha
- Añadir filtros de trabajos por cliente, estado y fecha
- Añadir vista específica de cliente con trabajos y métricas

## Estado actual del desarrollo
- [x] Cliente como entidad principal
- [x] Trabajos generados a partir del cliente
- [x] Presupuesto con desglose de materiales, tiempo y movilidad
- [x] Utilidades e impuestos opcionales en presupuesto
- [x] Resumen de ingresos y gastos por cliente
- [x] Filtro de ganancias por rango de fechas
- [x] Persistencia local para clientes, agenda, movimientos y trabajos
- [x] Filtros de trabajos por cliente, estado y fecha implementados

## Nota
Este documento sirve como spec de progreso y puede ampliarse con nuevas tareas, decisiones y módulos.

## Paleta de marca (propuesta)
La aplicación debe usar la paleta basada en la imagen de la empresa `Conecto` para mantener coherencia visual.

- Color principal (amarillo/dorado): `#FFB703`
- Color secundario (dorado oscuro): `#B37F00`
- Fondo/Paneles oscuros: `#0b0b0b` / `#111827`
- Texto sobre fondo oscuro: `#F9FAFB`
- Verde (acciones/WhatsApp): `#25D366`

Estrategia: usar `--brand` para acentos (botones, resaltados), `--bg-dark` para barras laterales y encabezados, y `--accent-green` para indicadores de contacto o acciones importantes.

## Notas de implementación rápidas
- Añadir variables CSS en `src/index.css` y usar `var(--brand)` en `src/App.css`.
- Mantener contraste de accesibilidad en botones y textos.
