# LoL Copilot - Mobile App

Aplicación móvil profesional para League of Legends construida con Ionic, React y TypeScript.

## 🚀 Arquitectura
Este proyecto utiliza una **Arquitectura Basada en Características (Feature-based)** para garantizar escalabilidad y una clara separación de responsabilidades.

### Estructura de Carpetas
- `src/api`: Instancias de Axios y configuración de interceptores (JWT).
- `src/features`: Módulos independientes por dominio:
  - `auth`: Gestión de sesión, store de Zustand y guardias de ruta.
  - `dashboard`: Estado de servidores y métricas del parche actual.
  - `champions`: Catálogo de campeones con datos de Data Dragon.
  - `items`: Buscador y comparador de objetos.
  - `builds`: Generador de configuraciones personalizadas.
- `src/layout`: Layout principal con pestañas (Tabs).
- `src/types`: Definiciones de TypeScript compartidas.

## ✨ Funcionalidades

### 1. Autenticación Profesional
- Login con Email/Password y OAuth (Google).
- Gestión de tokens JWT con Refresh Token automático.
- Almacenamiento seguro del estado de sesión con Zustand Persist.

### 2. Dashboard en Tiempo Real
- Monitoreo del estado de servidores por región (NA, EUW, LAN, etc.).
- Resumen del Meta y campeones tendencia del parche actual.
- Actualización inteligente mediante polling optimizado con React Query.

### 3. Enciclopedia de Juego
- **Campeones**: Listado completo, búsqueda filtrada y detalles desde Data Dragon.
- **Objetos**: Catálogo de ítems con buscador dinámico.

## 🛠️ Tecnologías
- **Ionic Framework**: Componentes UI mobile-first nativos.
- **React Query**: Sincronización de estado del servidor y caché.
- **Zustand**: Gestión de estado global ligero.
- **Axios**: Cliente HTTP para integración con el BFF.

## 📋 Próximos Pasos
- [ ] Implementar vista de detalle profundo para campeones.
- [ ] Finalizar comparador de ítems (UI).
- [ ] Integrar guardado de builds con el backend real.
- [ ] Configurar notificaciones push para cambios en el estado de servidores.
