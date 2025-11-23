# Gati Marketplace & Registri Developer Platform

A production-grade, Linear-inspired UI built with **microfrontend architecture** using Vite, React, and Module Federation.

## 🏗️ Architecture

This project uses a **microfrontend architecture** with:
- **18 packages** in a pnpm workspace monorepo
- **3 shared packages** for design system, utilities, and types
- **1 shell app** that orchestrates all microfrontends
- **14 independent microfrontends** for marketplace and dashboard features

### Package Structure

```
gati-marketplace-ui/
├── packages/
│   ├── shared/
│   │   ├── ui/                    # @gati/ui - Design system
│   │   ├── utils/                 # @gati/utils - Utilities
│   │   └── types/                 # @gati/types - TypeScript types
│   ├── shell/                     # Shell app (Module Federation host)
│   ├── mf-modules/                # Modules marketplace MFE
│   ├── mf-plugins/                # Plugins marketplace MFE
│   ├── mf-models/                 # Models marketplace MFE
│   ├── mf-agents/                 # Agents marketplace MFE
│   ├── mf-templates/              # Templates marketplace MFE
│   ├── mf-assistants/             # Assistants marketplace MFE
│   ├── mf-insights/               # Insights marketplace MFE
│   ├── mf-dashboard/              # Registri dashboard MFE
│   ├── mf-modules-mgmt/           # Modules management MFE
│   ├── mf-plugins-mgmt/           # Plugins management MFE
│   ├── mf-workflows/              # Workflows MFE
│   ├── mf-timescape/              # Timescape MFE
│   ├── mf-logs/                   # Logs MFE
│   └── mf-settings/               # Settings MFE
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Installation

```bash
# Install dependencies
pnpm install

# Build shared packages
pnpm build:shared
```

### Development

```bash
# Run all microfrontends + shell concurrently
pnpm dev:all

# Or run shell app only
pnpm dev:shell

# Or run specific microfrontend standalone
pnpm dev:mf-modules
pnpm dev:mf-plugins
# etc.
```

The shell app will be available at `http://localhost:5000`

### Building for Production

```bash
# Build all packages
pnpm build:all

# Build specific package
cd packages/mf-modules
pnpm build
```

## 🎨 Design System

The design system (`@gati/ui`) includes:
- **Colors**: Gati brand colors + neutral palette
- **Typography**: Inter font with custom scale
- **Components**: Button, Card, Badge, Input, Dropdown, Tabs, CodeBlock, Table
- **Specialized Cards**: Module, Plugin, Model, Agent, Template cards

### Brand Colors

- Primary Green: `#339900`
- Dark Green: `#007F5C`
- Antique White: `#E6F4EA`
- Light Green: `#57FF02`

## 📦 Microfrontends

### Marketplace MFEs
- **mf-modules**: Browse and install modules
- **mf-plugins**: Browse and configure plugins
- **mf-models**: Browse AI/ML models
- **mf-agents**: Browse automation agents
- **mf-templates**: Browse project templates
- **mf-assistants**: Browse AI assistants
- **mf-insights**: Ecosystem analytics

### Registri Dashboard MFEs
- **mf-dashboard**: Project overview
- **mf-modules-mgmt**: Manage installed modules
- **mf-plugins-mgmt**: Manage installed plugins
- **mf-workflows**: Visual workflow editor
- **mf-timescape**: Time-travel data viewer
- **mf-logs**: Live logs viewer
- **mf-settings**: Project settings

## 🔧 Technology Stack

- **Build Tool**: Vite 5+
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Microfrontends**: Module Federation (@originjs/vite-plugin-federation)
- **State Management**: Zustand
- **Routing**: React Router v6
- **Icons**: Lucide React

## 📝 Development Workflow

Each microfrontend can be:
- Developed independently
- Deployed separately
- Versioned independently
- Owned by different teams

The shell app dynamically loads microfrontends at runtime using Module Federation.

## 🚢 Deployment

Each microfrontend can be deployed independently:
- **Shell app**: Main domain (e.g., `gati.dev`)
- **MFE modules**: `modules.gati.dev` or CDN
- **MFE plugins**: `plugins.gati.dev` or CDN
- etc.

## 📄 License

MIT
