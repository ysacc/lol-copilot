# LoL Copilot 🎮🤖

**LoL Copilot** es tu asistente definitivo para League of Legends, diseñado específicamente para móviles. Combina el poder de la IA con datos en tiempo real de Riot Games para ofrecerte consejos tácticos, builds optimizadas, contexto de lore y resúmenes de parches, todo con un lenguaje coloquial de invocador.

## 🚀 Estructura del Proyecto

El proyecto utiliza una arquitectura de **monorepo** profesional gestionada con **pnpm workspaces** y **Turborepo**:

```text
lol-copilot/
├── apps/
│   ├── mobile-app/         # Frontend: Ionic + React + TypeScript (UI Premium)
│   │   ├── src/
│   │   │   ├── components/  # UI (Cards, modales, player global)
│   │   │   ├── pages/       # Vistas (Chat, Campeones, Dashboard)
│   │   │   ├── store/       # Estado global (Zustand)
│   ├── server/             # Backend (BFF): NestJS
│   │   ├── src/
│   │   │   ├── chat/        # Motor de IA y lógica de chat
│   │   │   ├── ddragon/     # Integración con Data Dragon de Riot
├── packages/
│   └── shared/             # Tipos y utilidades compartidas
├── pnpm-workspace.yaml     # Configuración de espacios de trabajo
├── turbo.json              # Orquestador de tareas de alto rendimiento
└── package.json            # Scripts globales del monorepo
```

## 🛠️ Tecnologías

### Core & Infra
- **pnpm**: Gestión eficiente de dependencias.
- **Turborepo**: Orquestación de tareas y cacheo inteligente.
- **Docker**: Preparado para despliegue en contenedores.

### Frontend
- **Ionic Framework + React**: Estética gamer con glassmorphism y neones.
- **Zustand**: Sincronización de audio global y estado de la app.
- **TanStack Query**: Sincronización eficiente con la API.

### Backend
- **NestJS**: Arquitectura modular para el servidor.
- **YouTube Engine**: Integración de multimedia persistente.

## 📂 Guía de Inicio Rápido

### 1. Requisitos
- Node.js v18 o superior.
- pnpm instalado globalmente: `npm install -g pnpm`.

### 2. Configuración
Instala todas las dependencias del monorepo desde la raíz:
```bash
pnpm install
```

### 3. Desarrollo
Inicia todas las aplicaciones (Frontend y Backend) en paralelo con un solo comando:
```bash
pnpm dev
```
> [!TIP]
> Turbo se encargará de levantar el servidor de NestJS y el entorno de desarrollo de Vite (Ionic) simultáneamente.

### 4. Variables de Entorno
Copia el archivo de ejemplo y configura tu **Riot API Key** en `apps/server/.env`.

---

¡Nos vemos en la Grieta del Invocador! 🚀🎧
