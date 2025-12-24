# Project Overview & Product Development Requirements (PDR)

**Project Name**: GocDecor (gocdecor)
**Version**: 0.1.0
**Last Updated**: 2025-12-24
**Status**: Active Development - MVP Phase
**Repository**: https://github.com/[repo-path]

## Executive Summary

GocDecor is a Vietnamese interior design image tagging application for the Asian market. It enables designers and content creators to annotate interior design photos with interactive hotspots linked to e-commerce products (Shopee, Tiki, Lazada, TikTok, Amazon). The platform provides zoom/pan capabilities, JSON-based data management, and full localization for Vietnamese users.

## Project Purpose

### Vision
Revolutionize interior design shopping by creating an interactive, image-based commerce platform that seamlessly connects interior design inspiration with shoppable products.

### Mission
Provide Vietnamese interior designers and consumers with:
- Easy-to-use image annotation tools for design tagging
- Direct product links to local e-commerce platforms (Shopee, Tiki, Lazada)
- Global marketplace integration (TikTok, Amazon)
- Persistent data with localStorage and JSON import/export
- Intuitive zoom/pan interaction for detailed design inspection

### Value Proposition
- **For Designers**: Monetize design work through affiliate links and product recommendations
- **For Consumers**: Discover and purchase design items directly from inspiration photos
- **Market Focus**: Vietnamese market with local e-commerce integration
- **Technical Excellence**: Modern Next.js stack with optimized performance

## Project Scope

### Current State
- **What Exists**:
  - Full Next.js 16 + React 18.3 application structure
  - Image hotspot editor with zoom/pan capabilities
  - Product tooltip system with e-commerce platform links
  - Authentication system (login/signup pages)
  - Feed/browsing interface for design collections
  - JSON import/export functionality
  - localStorage persistence
  - Vietnamese localization ready
- **What's Missing**:
  - Backend API implementation
  - Authentication backend
  - Database schema
  - Deployment infrastructure
- **Next Steps**: Backend development, testing, deployment planning

### Core Features

**Hotspot Editor**:
- Drag-and-drop image upload
- Interactive hotspot placement (x, y coordinates as percentages)
- Tag management with add/edit/delete
- Product information form (platform, title, price, link, image)
- JSON import/export for data persistence
- Zoom and pan for detailed annotation

**Feed System**:
- Design collection browsing
- Product discovery through image hotspots
- Filter bar for collections
- "Shop This Look" functionality
- Individual feed detail views

**E-Commerce Integration**:
- Multi-platform support: Shopee, Tiki, Lazada, TikTok, Amazon, Other
- Direct product links
- Platform-specific branding

**User System**:
- User authentication (login/signup)
- Session management with httpOnly cookies
- User profile management (future phases)

## Technical Foundation

### Current Technology Stack

**Frontend**:
- Next.js 16.0.10 (App Router)
- React 18.3.1
- TypeScript 5.6.2
- Tailwind CSS 3.4.15 with custom theme
- Headless UI 2.2.9 (accessibility components)
- lucide-react 0.561.0 (icons)
- react-zoom-pan-pinch 3.7.0 (image interaction)
- react-modal-sheet 5.2.1 (bottom sheet modals)
- react-hot-toast 2.6.0 (notifications)
- react-router-dom 7.10.1 (routing)
- tailwindcss-animate 1.0.7 (animations)

**Backend Integration**:
- HTTP client (lib/api.ts) with cookie-based auth
- Environment-based API configuration
- Support for httpOnly secure cookies

**Development & Build**:
- Vite 6.0.1 (legacy build system)
- ESLint 9.15.0 (linting)
- TypeScript strict mode
- npm package manager
- Node.js >= 18.0.0

### Development Practices
- YAGNI - implement only what's needed
- KISS - prefer simplicity over complexity
- DRY - eliminate code duplication
- Files < 500 lines - maintainable components
- Component-driven development
- Test-driven approach (future)

### Quality Standards
- Conventional commits enforced
- TypeScript strict type checking
- Code review automation
- Documentation synchronized with code
- Secret scanning before commits
- Zero hardcoded credentials policy

## Success Metrics

### Technical Success
- Component render time < 50ms (interactive)
- Image zoom/pan responsiveness < 16ms (60fps)
- JSON export/import completes < 500ms for 50 hotspots
- Bundle size < 300KB (gzipped)
- Lighthouse score > 90

### User Success
- Time to annotate first image < 2 minutes
- Hotspot accuracy > 95%
- User retention (7-day) > 40%
- Design collection completion rate > 70%

### Business Success
- Affiliate click-through rate > 5%
- Average revenue per design > $50 VND equivalent
- Designer onboarding time < 10 minutes
- Marketplace partnership integration (Q2 2025)

### Code Quality
- TypeScript strict mode compliance 100%
- Code coverage > 80%
- ESLint errors 0
- Bundle size optimization tracking

## Constraints & Assumptions

### Technical Constraints
- Frontend: Next.js 16+ required for App Router
- Backend API required at `process.env.NEXT_PUBLIC_API_URL`
- httpOnly cookie-based authentication
- localStorage for local data persistence
- Modern browsers (Chrome, Firefox, Safari, Edge)

### Market Constraints
- Vietnamese language requirement
- Multi-currency support (VND primary)
- E-commerce platform API dependencies (Shopee, Tiki, etc.)
- Regional compliance (data residency, payment regulations)

### Operational Constraints
- Team availability for backend development
- Design review cycles
- QA testing capacity
- Deployment infrastructure

## Risk Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| API integration delays | Medium | High | Parallel backend work, mock APIs |
| E-commerce platform API changes | Medium | Medium | Abstract platform layer, version management |
| Image upload performance | Medium | Medium | Implement compression, lazy loading |
| Browser compatibility issues | Low | Medium | Extensive testing, polyfills |
| User adoption friction | High | High | Simple UX, onboarding flow |
| Data loss from localStorage | Low | Critical | Cloud sync, daily backups |

## Dependencies

### External APIs
- Shopee Affiliate API
- Tiki Affiliate API
- Lazada Affiliate API
- TikTok Shop API
- Amazon Product API

### Libraries & Tools
- Next.js App Router
- React Hooks
- Tailwind CSS
- Headless UI
- react-zoom-pan-pinch

### Backend Requirements
- Authentication service
- Database (PostgreSQL or MongoDB recommended)
- File storage (S3 or equivalent)
- Image optimization service

## Project Roadmap

### Phase 1: MVP (Current)
- Image hotspot editor
- Feed browsing
- Authentication UI
- E-commerce integration framework

### Phase 2: Backend Integration (Q1 2025)
- API endpoints
- Database schema
- User authentication backend
- Product caching

### Phase 3: Marketplace Launch (Q2 2025)
- Affiliate program integration
- Revenue sharing dashboard
- Advanced analytics
- Designer portfolio

### Phase 4: Platform Expansion (Q3+ 2025)
- Mobile app (React Native)
- AI-powered recommendations
- 3D room visualization
- Community features

## Glossary

- **Hotspot**: Interactive marker on image with product information
- **Tag**: Label and metadata for a hotspot
- **Platform**: E-commerce marketplace (Shopee, Tiki, etc.)
- **Affiliate Link**: Monetized product URL
- **Feed**: Collection of design photos
- **VND**: Vietnamese Dong (currency)

## Support & References

### Internal Documentation
- [Codebase Summary](./codebase-summary.md)
- [Code Standards](./code-standards.md)
- [System Architecture](./system-architecture.md)
- [Project Roadmap](./project-roadmap.md)

### Tech Stack References
- [Next.js 16 Docs](https://nextjs.org/)
- [React 18 Hooks](https://react.dev/)
- [TypeScript 5.6](https://www.typescriptlang.org/)
- [Tailwind CSS 3.4](https://tailwindcss.com/)

### E-Commerce Integrations
- [Shopee Affiliate API](https://shopee.com/)
- [Tiki Affiliate Program](https://tiki.vn/)
- [Lazada Seller Center](https://sellercenter.lazada.com/)

## Unresolved Questions

1. **Backend Timeline**: When will backend API be ready?
2. **Database Choice**: PostgreSQL or MongoDB for product data?
3. **Payment Integration**: Direct payment or affiliate-only model?
4. **Mobile Strategy**: Native app or PWA?
5. **Scaling Plan**: Expected concurrent users at launch?
6. **Analytics**: Third-party service or custom tracking?
7. **Support Channel**: Email, chat, or community forum?
8. **Content Moderation**: User-generated design approval process?
