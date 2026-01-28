# GocDecor (gocdecor)

Vietnamese interior design image tagging application with e-commerce platform integration.

## Overview

GocDecor enables designers and content creators to annotate interior design photos with interactive hotspots linked to shoppable products on Shopee, Tiki, Lazada, TikTok, and Amazon. Features include zoom/pan image interaction, JSON-based data management, and Vietnamese localization.

## Getting Started

### Quick Start

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm build

# Lint code
npm run lint
```

### Live at
- Dev: http://localhost:5173
- Routes:
  - `/` - Home page
  - `/hotspot` - Image editor
  - `/feeds` - Design gallery
  - `/account` - Account (earnings, withdraw, QR sync)

## Documentation

Quick reference (full docs in `./docs/`):

- **[Project Overview & PDR](./docs/project-overview-pdr.md)** - Vision, features, success metrics, roadmap
- **[Code Standards](./docs/code-standards.md)** - Coding conventions, file organization, testing
- **[Codebase Summary](./docs/codebase-summary.md)** - Component structure, data flow
- **[System Architecture](./docs/system-architecture.md)** - Frontend/backend design, API schema

## Current Status

**Status**: MVP Phase - Frontend Complete
**Last Updated**: 2025-12-24
**Phase**: Backend API Integration (Q1 2025)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16, React 18.3, TypeScript 5.6 |
| **Styling** | Tailwind CSS 3.4, Headless UI 2.2.9 |
| **Interaction** | react-zoom-pan-pinch, react-modal-sheet |
| **Icons** | lucide-react 0.561.0 |
| **Notifications** | react-hot-toast 2.6.0 |
| **State** | Context API, localStorage |
| **Build** | Vite 6.0.1, Next.js |
| **Linting** | ESLint 9.15.0 |
| **Backend** | (In development - see Architecture doc) |

## Features

- **Image Editor**: Drag-drop hotspot annotation with zoom/pan
- **Tag Management**: Create, edit, delete tags with product info
- **E-Commerce**: Direct links to Shopee, Tiki, Lazada, TikTok, Amazon
- **Data Persistence**: JSON import/export + localStorage
- **Feed System**: Browse design collections
- **Guest Auth**: Anonymous guest ID with PIN protection
- **Dashboard**: View earnings, withdraw (PIN-protected)
- **QR Sync**: Transfer account between devices via QR code
- **Authentication**: Login/signup pages (backend pending)
- **Vietnamese Localization**: Market-specific support

## Project Structure

```
gocdecor/
├── app/              # Next.js pages & routing
├── components/       # React components (21 files)
├── hooks/           # Custom React hooks
├── lib/             # Utilities & state
├── types/           # TypeScript definitions
├── public/          # Static assets
├── docs/            # Documentation
└── .claude/         # Development workflow config
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Legacy Vite commands
npm run dev:vite
npm run build:vite
```

## Code Standards

- **TypeScript**: Strict mode enabled
- **Formatting**: 2-space indentation via Prettier
- **Linting**: ESLint configuration
- **Components**: < 500 lines per file
- **Commits**: Conventional Commits format
- **Testing**: > 80% coverage target (pending)

See [Code Standards](./docs/code-standards.md) for details.

## Contributing

All contributors must follow:
1. [Code Standards](./docs/code-standards.md)
2. [Conventional Commits](https://conventionalcommits.org/)
3. Development rules in `.claude/workflows/`

Code review required before merge. See `/docs/` for architecture decisions.

## Next Steps

1. **Q1 2025**: Backend API development
2. **Q2 2025**: E-commerce affiliate integration
3. **Q3 2025**: Mobile app (React Native)
4. **Q4 2025**: AI recommendations & 3D visualization

See [Project Roadmap](./docs/project-roadmap.md) for details.

## License

Proprietary - Vietnamese Interior Design Platform
