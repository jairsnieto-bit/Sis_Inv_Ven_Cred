# 🏗️ Arquitectura del Sistema

## Vista General

```
┌─────────────────────────────────────────────────────────────────┐
│                    ARQUITECTURA GENERAL                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐    ┌──────────────────────────────────────┐   │
│  │   ELECTRON   │    │      FRONTEND (React + Vite)         │   │
│  │   (Shell)    │───▶│  ┌─────────┐ ┌────────┐ ┌────────┐  │   │
│  │              │    │  │  Pages  │ │Components│ │  Hooks │  │   │
│  │  Window Mgr  │    │  └─────────┘ └────────┘ └────────┘  │   │
│  │  System Tray │    │  ┌─────────────────────────────────┐  │   │
│  │  Auto Update │    │  │   Estado (Zustand + React Query) │  │   │
│  └──────────────┘    │  └─────────────────────────────────┘  │   │
│                      └──────────────┬───────────────────────┘   │
│                                     │ HTTP/REST (Axios)          │
│                                     ▼                            │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              BACKEND (Express + TypeScript)               │   │
│  │  ┌────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐  │   │
│  │  │ Routes │→│Controllers│→│ Services │→│  Prisma ORM  │  │   │
│  │  └────────┘ └──────────┘ └──────────┘ └──────┬───────┘  │   │
│  │  ┌────────────────────────────────────────────┤          │   │
│  │  │   Middleware (Auth, Validation, Logger)     │          │   │
│  │  └────────────────────────────────────────────┘          │   │
│  └──────────────────────────────────────────────────────────┘   │
│       │                    │                                     │
│       ▼                    ▼                                     │
│  ┌─────────┐    ┌──────────────────┐                            │
│  │PostgreSQL│    │  Redis + BullMQ  │                            │
│  │(Datos)   │    │  (Colas/Jobs)    │                            │
│  └─────────┘    └────────┬─────────┘                            │
│                           │                                      │
│                           ▼                                      │
│                  ┌──────────────────┐                            │
│                  │  WhatsApp Worker │                            │
│                  │  (Alertas/Mora)  │                            │
│                  └──────────────────┘                            │
└─────────────────────────────────────────────────────────────────┘
```

## Características del diseño

- **Monorepo:** Todo el código en un solo repositorio con npm workspaces
- **Un solo negocio:** No hay multi-empresa
- **Una sola bodega:** Sin gestión multi-bodega
- **Múltiples usuarios:** Con roles y permisos diferenciados
- **Moneda:** Pesos colombianos (COP)
- **Zona horaria:** America/Bogota

---

*Documento en desarrollo*
