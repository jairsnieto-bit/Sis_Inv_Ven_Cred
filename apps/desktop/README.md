# 🖥️ Inventario App - Desktop (Electron)

## Estado: Pendiente de implementar

Esta carpeta contendrá la aplicación de escritorio basada en Electron.

### Implementación planificada

- **Proceso principal:** `src/main.ts`
- **Script de preload:** `src/preload.ts`
- **Canales IPC:** `src/ipc/`
- **Empaquetado:** electron-builder para Windows

### Requisitos previos

Esta implementación se realizará en la Fase 8 del proyecto, después de tener:
1. ✅ Frontend web funcional
2. ✅ Backend API funcional
3. ✅ Todos los módulos de negocio implementados

### Notas

- La aplicación de escritorio cargará el frontend web como contenido principal
- Se comunicará con el backend API local o remoto
- Incluirá funcionalidades nativas: system tray, auto-update, notificaciones
