# 📦 Inventario App

Sistema profesional de inventario, ventas, créditos y gestión de cartera para un solo negocio con una bodega.

## 🏗️ Arquitectura

Monorepo con npm workspaces:

```
inventario-app/
├── apps/
│   ├── web/          → Frontend React + Vite + TypeScript + Tailwind CSS
│   ├── api/          → Backend Express + TypeScript + Prisma
│   └── desktop/      → Shell Electron (pendiente de implementar)
├── packages/
│   └── shared/       → Tipos, constantes y utilidades compartidas
├── infrastructure/
│   └── docker/       → Docker Compose (PostgreSQL + Redis)
├── docs/             → Documentación del proyecto
├── .env.example      → Plantilla de variables de entorno
├── tsconfig.base.json
└── package.json      → Root workspace config
```

## 🛠️ Tecnologías

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS 4 |
| Backend | Node.js, Express, TypeScript |
| ORM | Prisma |
| Base de datos | PostgreSQL |
| Colas/Jobs | Redis + BullMQ |
| Desktop | Electron (pendiente) |
| Moneda | Pesos colombianos (COP) |
| Zona horaria | America/Bogota |

## 🚀 Inicio rápido

### Prerequisitos

- Node.js >= 18
- npm >= 9
- Docker y Docker Compose (para PostgreSQL y Redis)

### Instalación

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd inventario-app

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con los valores correspondientes

# 4. Levantar servicios (PostgreSQL + Redis)
cd infrastructure/docker
docker compose up -d
cd ../..

# 5. Ejecutar migraciones de base de datos (cuando estén disponibles)
# npm run prisma:migrate --workspace=apps/api

# 6. Iniciar el frontend en modo desarrollo
npm run dev:web

# 7. Iniciar el backend en modo desarrollo (cuando esté implementado)
# npm run dev:api
```

## 📋 Módulos del sistema

- **Autenticación y usuarios** — Login, roles y permisos
- **Inventario** — Productos, categorías, stock y movimientos
- **Ventas** — Contado, crédito pago único, crédito a cuotas
- **Cartera** — Cuentas por cobrar, abonos y pagos
- **Alertas** — Vencimiento, mora y notificaciones
- **WhatsApp** — Integración manual y automática
- **Reportes** — Dashboard, ventas, cartera e inventario

## 📄 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev:web` | Inicia el frontend en modo desarrollo |
| `npm run dev:api` | Inicia el backend en modo desarrollo |
| `npm run build` | Compila todos los paquetes y aplicaciones |
| `npm run build:web` | Compila solo el frontend |
| `npm run build:api` | Compila solo el backend |
| `npm run build:shared` | Compila el paquete compartido |
| `npm run typecheck` | Verifica tipos en todos los workspaces |
| `npm run clean` | Limpia node_modules y dist |

## 📝 Estado actual

**Fase 1 — Preparación de estructura** ✅ Completada

Próximas fases:
- Fase 2: Configuración de base de datos y Prisma
- Fase 3: Autenticación y gestión de usuarios
- Fase 4: Módulo de inventario
- Fase 5: Módulo de ventas
- Fase 6: Módulo de cartera y créditos
- Fase 7: Automatizaciones (Redis, WhatsApp)
- Fase 8: Aplicación de escritorio (Electron)

## 📐 Convenciones

- Idioma de la interfaz: **Español**
- Moneda: **Pesos colombianos (COP)**
- Zona horaria: **America/Bogota**
- Un solo negocio, una sola bodega
- Múltiples usuarios con diferentes permisos

## 👥 Equipo

Proyecto en desarrollo.

---

*Última actualización: 2026*
