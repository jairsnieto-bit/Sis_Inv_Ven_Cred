# 🐳 Docker - Inventario App

## Servicios

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| PostgreSQL | 5432 | Base de datos principal |
| Redis | 6379 | Colas de trabajo y caché |
| Redis Commander | 8081 | UI para Redis (perfil: tools) |

## Uso

### Iniciar servicios principales
```bash
docker compose up -d
```

### Iniciar con herramientas de desarrollo
```bash
docker compose --profile tools up -d
```

### Detener servicios
```bash
docker compose down
```

### Detener y eliminar datos
```bash
docker compose down -v
```

### Ver logs
```bash
docker compose logs -f postgres
docker compose logs -f redis
```

## Credenciales (desarrollo)

| Servicio | Usuario | Contraseña | Base de datos |
|----------|---------|------------|---------------|
| PostgreSQL | inventario_user | inventario_pass | inventario_db |
| Redis | - | sin contraseña | - |

⚠️ **Estas credenciales son solo para desarrollo. Nunca usar en producción.**
