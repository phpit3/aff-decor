# System Architecture

**Project**: GocDecor (gocdecor)
**Last Updated**: 2025-12-24
**Version**: 0.1.0
**Status**: MVP Frontend Complete - Backend Integration Pending

## Overview

GocDecor architecture separates frontend (complete) from backend (to be developed). The frontend uses Next.js 16 with React 18.3 for a component-driven approach. Data flows through Context API for state management and localStorage for persistence. The backend will handle authentication, database, and e-commerce integrations.

## ClaudeKit Tooling Architecture

The project includes built-in support for professional development practices through the ClaudeKit framework:

### Development Infrastructure

**Agent-Based Orchestration**:
- 14+ specialized AI agents for planning, implementation, testing, and documentation
- Sequential and parallel execution patterns
- File-based agent communication protocol
- Agent coordination through markdown reports

**Command-Driven Workflows**:
- 50+ slash commands for rapid development
- Automated feature implementation workflow
- Testing and quality assurance automation
- Documentation synchronization

**Integrated Skills**:
- 20+ specialized technology skills
- Cloud platforms (Cloudflare, Google Cloud)
- Databases (MongoDB, PostgreSQL)
- Web frameworks (Next.js, React, Turborepo)
- UI libraries (shadcn/ui, Tailwind CSS)
- Development tools (Docker, FFmpeg, ImageMagick)

**Performance Hooks**:
- Session initialization with context detection
- Development rules injection on every prompt
- Subagent context optimization
- Scout-block for performance (blocks heavy directories)

### Quality & Release System

**Automated Testing**:
- Test execution before commits/pushes
- Coverage requirements (> 80% target)
- Integration and E2E test support

**Code Quality**:
- Automated code review via agent
- Linting and type checking
- Security scanning for secrets
- Conventional commit enforcement

**Release Management**:
- Semantic versioning (MAJOR.MINOR.PATCH)
- Automated changelog generation
- GitHub releases
- Optional NPM publishing

## Frontend Architecture (Current)

### Application Layers

**Presentation Layer** (`/components`):
- 21 React components organized by feature
- Reusable UI primitives (button, logo, hover-card)
- Feature-specific components (editor, feed, auth)
- Stateless components for composition

**State Management Layer** (`/lib/auth-context.tsx`):
- Context API for global auth state
- Custom hooks for local state (useImageTags, useInView)
- localStorage integration for persistence
- Mock authentication (to be replaced with backend)

**Data Layer** (`/lib`):
- Storage utilities (localStorage wrapper)
- API client (lib/api.ts) - cookie-based HTTP client
- Type definitions (/types/index.ts)
- Mock data for development
- Export/import utilities

**Routing Layer** (`/app`):
- Next.js App Router
- Route groups for organization
- Dynamic routes ([id] patterns)
- Layout inheritance

### Data Flow Architecture

```
User Interaction (UI)
        ↓
Component Event Handlers
        ↓
Context API / Hooks
        ↓
localStorage or API Call
        ↓
Data Persistence
```

**Example Flow - Create Hotspot**:
1. User clicks image → MouseEvent
2. TagForm component captures position
3. useImageTags hook updates state
4. Component re-renders with new marker
5. localStorage saves tag data
6. JSON export includes new hotspot

### Component State Management

**Local State** (useState):
- Form inputs (TagForm, LoginForm)
- UI state (modal open/close)
- Temporary data

**Global State** (Context API):
- Authentication status
- Current user info
- User preferences

**Persistent State** (localStorage):
- Design/hotspot data
- User settings
- Session tokens (when backend ready)

## Backend Architecture (Planned)

### API Design

**Base URL**: `process.env.NEXT_PUBLIC_API_URL` (default: http://localhost:8000)

**Authentication Endpoints**:
- `POST /auth/register` - User signup
- `POST /auth/login` - User login
- `GET /auth/me` - Current user info
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Token refresh

**Design Endpoints** (Planned):
- `GET /designs` - List user designs
- `POST /designs` - Create new design
- `GET /designs/:id` - Get design details
- `PUT /designs/:id` - Update design
- `DELETE /designs/:id` - Delete design

**Hotspot Endpoints** (Planned):
- `POST /designs/:designId/hotspots` - Add hotspot
- `PUT /designs/:designId/hotspots/:hotspotId` - Update hotspot
- `DELETE /designs/:designId/hotspots/:hotspotId` - Delete hotspot

**E-Commerce Endpoints** (Planned):
- `GET /products/:platform/:productId` - Get product info
- `POST /products/search` - Search products
- `GET /affiliates/link` - Generate affiliate link

### Database Schema (Recommended)

**PostgreSQL** recommended for relational data:

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  passwordHash VARCHAR NOT NULL,
  displayName VARCHAR,
  createdAt TIMESTAMP
);

-- Designs (Collections)
CREATE TABLE designs (
  id UUID PRIMARY KEY,
  userId UUID REFERENCES users,
  title VARCHAR,
  description TEXT,
  imageUrl VARCHAR,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);

-- Hotspots (Tags with Product Info)
CREATE TABLE hotspots (
  id UUID PRIMARY KEY,
  designId UUID REFERENCES designs,
  x FLOAT,
  y FLOAT,
  label VARCHAR,
  platform VARCHAR,
  productId VARCHAR,
  productTitle VARCHAR,
  productPrice VARCHAR,
  productLink VARCHAR,
  productImage VARCHAR,
  createdAt TIMESTAMP
);

-- User Sessions
CREATE TABLE sessions (
  id VARCHAR PRIMARY KEY,
  userId UUID REFERENCES users,
  token VARCHAR,
  expiresAt TIMESTAMP
);
```

### Authentication Strategy

**Current** (Frontend Mock):
- Form-based login/signup
- localStorage for session storage

**Planned** (Backend Integration):
- Email/password authentication
- httpOnly cookie-based sessions
- JWT tokens for mobile/API access
- Refresh token rotation
- CORS configuration for frontend

### External Services Integration

**E-Commerce Platforms**:
- **Shopee Affiliate API**: Product search, link generation, tracking
- **Tiki Affiliate API**: Product catalog, commissions
- **Lazada Affiliate API**: Product data, tracking
- **TikTok Shop API**: Trending products, analytics
- **Amazon Product API**: Global product data

**Infrastructure**:
- File storage (S3 or equivalent) for design images
- Image optimization service (compression, resizing)
- CDN for static assets
- Email service for notifications

### Scalability Considerations

**Horizontal Scaling**:
- Stateless API design
- Database connection pooling
- Session management via Redis (future)
- Load balancer in front of API servers

**Vertical Optimization**:
- Database indexing on frequently queried fields
- Query optimization for design retrieval
- Image caching and CDN distribution
- Frontend bundle optimization (current: ~300KB)

## Component Design (Placeholder)

Once architecture is defined, this section will include:

### Core Components
- [To be defined based on requirements]
- [Service descriptions and responsibilities]
- [Data flow between components]

### Data Layer
- [Database selection and schema]
- [Caching strategy]
- [Data persistence approach]

### API Layer
- [REST/GraphQL/RPC endpoints]
- [Authentication and authorization]
- [Rate limiting and throttling]

### Presentation Layer
- [UI framework selection]
- [Component organization]
- [State management]

### Integration Points
- [Third-party services]
- [MCP integrations]
- [External APIs]

## Scalability Considerations

### Horizontal Scalability

**Load Balancing**:
- Design for statelessness where possible
- Session management strategy
- Database connection pooling

**Parallel Processing**:
- Queue-based processing patterns
- Worker processes for long-running tasks
- Concurrent request handling

### Vertical Scalability

**Performance Optimization**:
- Caching layers (Redis, CDN)
- Database query optimization
- Lazy loading and code splitting
- Asset compression

**Resource Efficiency**:
- Memory management
- CPU utilization
- Network bandwidth optimization

## Security Architecture

### Authentication & Authorization

**Identity Management**:
- User registration and login
- OAuth 2.1 support available (better-auth skill)
- Multi-factor authentication consideration
- Session token management

**Access Control**:
- Role-based access control (RBAC)
- Permission-based authorization
- Resource-level security

### Data Security

**Encryption**:
- TLS/SSL for transport
- Data at rest encryption (if applicable)
- Secure password hashing (bcrypt, argon2)

**Input Validation**:
- Validate all user inputs
- Sanitize for SQL injection prevention
- XSS protection
- CSRF token validation

**Secret Management**:
- Environment variables for secrets
- No hardcoded credentials
- Pre-commit secret scanning
- Secure credential rotation

### Compliance & Standards

**Security Standards**:
- OWASP Top 10 awareness
- Security best practices
- Dependency vulnerability scanning
- Regular security updates

## Deployment Architecture

### Development Environment

**Local Development**:
- Claude Code CLI with agents
- Local git repository
- Node.js runtime (>= 18.0.0)
- Development database

**Workflow**:
- Feature development with `/cook` command
- Testing with `/test` command
- Code review with automated agent
- Documentation updates with `/docs:update`
- Commits with `/git:cm` command

### Staging Environment

- Mirror of production setup
- Performance and integration testing
- Security validation
- Database migration testing

### Production Environment

**Deployment Options** (to be selected):
- Cloudflare Workers (serverless edge)
- Traditional VPS or cloud VM
- Container orchestration (Kubernetes)
- Platform-as-a-Service (Heroku, Railway, etc.)

**Operational Requirements**:
- Monitoring and alerting
- Logging and error tracking
- Database backups
- Disaster recovery plan

## Technology Stack (TBD)

### Runtime & Languages
- **Default**: Node.js >= 18.0.0
- [Other runtimes TBD based on requirements]

### Frontend (if applicable)
- **Recommended**: React or Next.js (skills available)
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: [TBD]
- **Routing**: [TBD]

### Backend (if applicable)
- **Framework**: [TBD - Express, NestJS, FastAPI, etc.]
- **API**: REST, GraphQL, or other [TBD]
- **Authentication**: Better Auth (available skill)
- **Database**: MongoDB or PostgreSQL (skills available)

### Infrastructure
- **Hosting**: [TBD]
- **Container**: Docker (skill available)
- **CI/CD**: GitHub Actions (configured)
- **Monitoring**: [TBD]

## Data Flow Architecture (Placeholder)

```
[User Interface]
       ↓
[API Layer]
       ↓
[Business Logic]
       ↓
[Data Layer]
       ↓
[Database / Cache]
```

Will be detailed once application architecture is defined.

## Component Interaction Diagram

TBD - will be created once architectural decisions are made.

## Monitoring & Observability

### Metrics Collection
- Application performance metrics
- Database query performance
- API response times
- Error rates and types
- User activity metrics

### Logging
- Structured logging format
- Log aggregation and search
- Error stack traces
- Request/response logging

### Alerting
- Critical error notifications
- Performance threshold alerts
- Uptime monitoring
- Database health checks

## Failure Handling & Recovery

### Error Handling Strategy
- Graceful degradation for failures
- User-friendly error messages
- Fallback mechanisms
- Retry logic for transient errors

### Data Consistency
- Transaction management
- ACID compliance (where applicable)
- Data synchronization
- Backup and restore procedures

### High Availability
- Redundancy where critical
- Health checks and auto-recovery
- Load balancing
- Database replication

## Performance Requirements (TBD)

Once requirements are defined, establish:
- API response time targets
- Throughput requirements (requests/sec)
- Concurrent user capacity
- Database query performance SLAs
- Cache hit rate targets
- Page load time targets (if web UI)

## Extension & Evolution Points

### Modular Design
- Plugin system capability (if applicable)
- Service isolation
- Feature flags for gradual rollout
- Backward compatibility considerations

### Migration Paths
- Database migration strategy
- API versioning approach
- Technology upgrade paths
- Scaling escalation plan

## Architecture Review Checklist

- [ ] Architecture aligns with requirements
- [ ] Scalability strategy defined
- [ ] Security measures identified
- [ ] Performance requirements met
- [ ] Deployment strategy clear
- [ ] Monitoring and observability planned
- [ ] Failure scenarios addressed
- [ ] Team has skill to implement

## References

### Internal Documentation
- [Project Overview & PDR](./project-overview-pdr.md)
- [Code Standards](./code-standards.md)
- [Codebase Summary](./codebase-summary.md)
- [Project Instructions](../CLAUDE.md)

### External Resources
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [12 Factor App](https://12factor.net/)
- [OWASP Architecture](https://owasp.org/www-community/attacks/xss/)

## Unresolved Questions

1. **Application Type**: Web app, API, CLI, desktop, mobile, or other?
2. **Technology Stack**: Specific languages, frameworks, and tools?
3. **Database Requirements**: Which database(s) are needed?
4. **Scaling Strategy**: Expected growth and scaling approach?
5. **Real-Time Features**: Do we need WebSockets, Server-Sent Events?
6. **External Services**: Which third-party services will integrate?
7. **Frontend Framework**: React, Vue, Svelte, or custom?
8. **Deployment Target**: Cloud provider, self-hosted, or platform?
9. **Geographic Distribution**: Single region or global edge?
10. **Compliance Requirements**: GDPR, HIPAA, PCI-DSS, or other?
