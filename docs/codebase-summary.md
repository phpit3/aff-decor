# Codebase Summary

**Project**: GocDecor (gocdecor)
**Last Updated**: 2025-12-24
**Version**: 0.1.0
**Status**: MVP Development Phase
**Repository**: Vietnamese Interior Design Image Tagging Platform

## Overview

GocDecor is an active Next.js 16 + React 18.3 application for Vietnamese interior design image tagging. The application features a complete hotspot editor, feed system, authentication UI, and e-commerce integration framework. The codebase uses TypeScript 5.6 with Tailwind CSS 3.4 for styling and includes comprehensive component architecture with localStorage persistence.

## Project Structure

```
gocdecor/
├── app/                       # Next.js App Router pages
│   ├── layout.tsx            # Root layout with AuthProvider
│   ├── page.tsx              # Home page
│   ├── globals.css           # Global Tailwind styles
│   ├── (auth)/               # Auth route group
│   │   ├── layout.tsx        # Auth-specific layout
│   │   ├── login/page.tsx    # Login page
│   │   └── signup/page.tsx   # Signup page
│   ├── hotspot/page.tsx      # Hotspot editor page
│   └── feeds/
│       ├── page.tsx          # Feed list page
│       └── [id]/page.tsx     # Feed detail page
├── components/               # React components (21 files)
│   ├── HomePage.tsx          # Home page main component
│   ├── FeedsPage.tsx         # Feed listing component
│   ├── FeedDetailPage.tsx    # Feed detail view
│   ├── HotspotEditorPage.tsx # Hotspot editor main
│   ├── Toolbar.tsx           # Navigation toolbar
│   ├── ImageUploader.tsx     # Drag-drop uploader
│   ├── TaggableImage.tsx     # Image with zoom/pan
│   ├── TagForm.tsx           # Tag input form
│   ├── Marker.tsx            # Hotspot marker
│   ├── ProductTooltip.tsx    # Product info tooltip
│   ├── TagListPanel.tsx      # Tag list sidebar
│   ├── SpaceDetailsForm.tsx  # Space metadata form
│   ├── auth/                 # Auth components
│   │   ├── LoginForm.tsx
│   │   ├── SignupForm.tsx
│   │   └── HeaderAuth.tsx
│   ├── feed/                 # Feed components
│   │   ├── PostCard.tsx
│   │   ├── FilterBar.tsx
│   │   └── ShopThisLook.tsx
│   └── ui/                   # UI primitives
│       ├── logo.tsx
│       ├── button.tsx
│       └── hover-card.tsx
├── hooks/                    # Custom React hooks
│   ├── useImageTags.ts       # Tag state management
│   └── useInView.ts          # Viewport detection
├── lib/                      # Utilities & helpers
│   ├── api.ts                # HTTP client (cookie-based auth)
│   ├── auth-context.tsx      # Auth state Context
│   ├── storage.ts            # localStorage wrapper
│   ├── export.ts             # JSON export/import
│   ├── mock-data.ts          # Mock feed data
│   ├── utils.ts              # clsx wrapper
│   └── toast.ts              # Toast notification wrapper
├── types/                    # TypeScript definitions
│   └── index.ts              # Core types
├── public/                   # Static assets
├── docs/                     # Project documentation
├── .claude/                  # Claude Code configuration
├── package.json              # Dependencies & scripts
└── .gitignore               # Version control exclusions
```

## Core Application Code

### Page Structure (App Router)
- **Home** (`/`): HomePage.tsx - Landing page with hero section
- **Login** (`/auth/login`): LoginForm.tsx - User authentication
- **Signup** (`/auth/signup`): SignupForm.tsx - User registration
- **Hotspot Editor** (`/hotspot`): HotspotEditorPage.tsx - Main editor interface
- **Feeds** (`/feeds`): FeedsPage.tsx - Design collection browsing
- **Feed Detail** (`/feeds/[id]`): FeedDetailPage.tsx - Individual design view

### Component Hierarchy

**Layout Components**:
- Root `layout.tsx` - Wraps entire app with AuthProvider
- Auth `layout.tsx` - Auth-specific styling
- Toolbar - Navigation across all pages

**Editor Components**:
- HotspotEditorPage (container)
  - ImageUploader (drag-drop file input)
  - TaggableImage (image with zoom/pan via react-zoom-pan-pinch)
  - Marker (individual hotspot visual)
  - TagForm (inline + sheet modal input)
  - TagListPanel (sidebar with all tags)
  - SpaceDetailsForm (metadata)

**Feed Components**:
- FeedsPage (list container)
  - FilterBar (collection filters)
  - PostCard (design card with images)
- FeedDetailPage (detail container)
  - ProductTooltip (hover info)
  - ShopThisLook (call-to-action)

**Auth Components**:
- LoginForm - Email/password input
- SignupForm - Registration form
- HeaderAuth - Current user display

**UI Primitives**:
- button.tsx - Reusable button component
- logo.tsx - GocDecor logo
- hover-card.tsx - Hover tooltip container

### Current State

**Implemented**:
- Full UI/component structure (21 components)
- Hotspot editor with zoom/pan functionality
- Tag management (create, read, update, delete)
- JSON import/export functionality
- localStorage persistence
- Authentication pages (login/signup)
- Feed browsing interface
- E-commerce platform integration framework
- TypeScript types for data models
- Tailwind CSS custom theme

**Not Yet Implemented**:
- Backend API endpoints
- Real authentication backend
- Database integration
- Image upload to server
- User session management
- Analytics tracking
- E-commerce affiliate API calls
- Mobile responsiveness (full)

### Technology Stack

**Runtime**:
- Node.js >= 18.0.0
- npm package manager

**Development Tools**:
- Claude Code CLI (agent orchestration)
- Git (version control)
- Semantic Release (versioning)
- Commitlint (commit standards)
- Husky (git hooks)
- Repomix (codebase compaction)

**CI/CD**:
- GitHub Actions workflows
- Conventional Commits enforcement
- Semantic versioning
- Automated releases

## Core Components

### 1. Agent System (14+ Agents)

**Planning & Research**:
- `planner.md` - Technical planning and architecture
- `researcher.md` - Research and analysis
- `brainstormer.md` - Solution ideation

**Implementation**:
- Main agent - Code implementation
- `ui-ux-designer.md` - Design creation
- `database-admin.md` - Database operations
- `scout.md` - Parallel exploration

**Quality**:
- `code-reviewer.md` - Code quality assessment
- `tester.md` - Testing and validation
- `debugger.md` - Issue analysis

**Operations**:
- `docs-manager.md` - Documentation management
- `git-manager.md` - Version control operations
- `project-manager.md` - Project tracking

### 2. Slash Commands (50+)

**Core Development**:
- `/plan [task]` - Research and planning
- `/cook [tasks]` - Feature implementation
- `/test` - Run tests
- `/ask [question]` - Technical consultation

**Fixing & Debugging**:
- `/debug [issues]` - Issue analysis
- `/fix:fast` - Quick fixes
- `/fix:hard` - Complex problems
- `/fix:ci`, `/fix:test`, `/fix:types` - Specialized fixes

**Design & Content**:
- `/design:fast`, `/design:good` - Design creation
- `/content:fast`, `/content:good` - Content creation

**Documentation**:
- `/docs:init` - Initialize docs
- `/docs:update` - Update docs
- `/docs:summarize` - Generate summaries

**Git Operations**:
- `/git:cm` - Stage and commit
- `/git:cp` - Commit and push
- `/git:pr` - Create pull requests

**Project Management**:
- `/watzup` - Status review
- `/journal` - Development journaling
- `/scout` - Codebase exploration

### 3. Skills Library (20+ Skills)

**DevOps & Cloud**:
- Cloudflare Workers, R2, Pages, KV
- Google Cloud Platform (Compute, Storage)
- Docker containerization

**Databases**:
- MongoDB (document database)
- PostgreSQL (relational database)

**Web Frameworks**:
- Next.js & React
- Turborepo (monorepos)
- RemixIcon library

**UI & Styling**:
- shadcn/ui components
- Tailwind CSS utilities
- Canvas-based design

**Authentication**:
- Better Auth integration
- OAuth 2.1 flows
- JWT & session management

**Debugging & Problem Solving**:
- Systematic debugging
- Root cause analysis
- Meta-pattern recognition
- Collision-zone thinking

**Development Tools**:
- Chrome DevTools automation
- Sequential thinking
- Skill creator

**Media Processing**:
- FFmpeg (video/audio)
- ImageMagick (images)
- AI Multimodal (Gemini)

**Document Processing**:
- PDF, DOCX, PPTX, XLSX handling

**Other**:
- Shopify ecommerce
- MCP server building
- Google Analytics
- Payment processing (SePay, Polar)

### 4. Hook System (4 Core Hooks)

**Session-Init** (`session-init.cjs`):
- Detects project type (monorepo/library)
- Identifies package manager
- Detects frameworks
- Sets 25+ environment variables

**Dev-Rules-Reminder** (`dev-rules-reminder.cjs`):
- Injects development rules
- Smart context deduplication
- Suggests workflows
- Token-efficient

**Subagent-Init** (`subagent-init.cjs`):
- Minimal context injection (~200 tokens)
- Efficient agent-to-agent communication
- Reduces token overhead

**Scout-Block** (`scout-block.cjs`):
- Cross-platform (Windows/Unix)
- Blocks heavy directories (node_modules, .git, etc.)
- Improves response time
- Zero-config setup

### 5. Workflows

**Primary Workflow** (`.claude/workflows/primary-workflow.md`):
- Complete development cycle
- Code → Testing → Review → Docs → Deploy

**Development Rules** (`.claude/workflows/development-rules.md`):
- YAGNI, KISS, DRY principles
- File size limits (< 500 lines)
- Code quality standards
- Pre-commit/push rules

**Orchestration Protocol** (`.claude/workflows/orchestration-protocol.md`):
- Sequential chaining
- Parallel execution
- Agent coordination patterns

**Documentation Management** (`.claude/workflows/documentation-management.md`):
- Keep docs synchronized
- Auto-update triggers
- Freshness checks

## Development Standards

### Code Standards
- **Files**: < 500 lines per file
- **Naming**: kebab-case for files, camelCase for vars
- **Testing**: > 80% coverage target
- **Security**: Input validation, no hardcoded secrets
- **Error Handling**: Try-catch everywhere

### Git Standards
- **Format**: Conventional Commits
- **Types**: feat, fix, docs, refactor, test, ci
- **Versioning**: Semantic (MAJOR.MINOR.PATCH)
- **History**: Clean, professional commits

### Documentation Standards
- **Format**: Markdown
- **Location**: `./docs/` directory
- **Freshness**: < 24 hours lag
- **Coverage**: Comprehensive and up-to-date

## Configuration Files

### package.json
- Node.js >= 18.0.0
- Development dependencies for testing, linting, releases
- Scripts for common tasks
- Ready for application code

### .github/workflows/release.yml
- Automated releases on main branch
- Semantic versioning
- Changelog generation
- GitHub releases with notes

### .releaserc.json
- Semantic Release configuration
- Commit type mapping
- Changelog format
- NPM publishing (optional)

### .commitlintrc.json
- Conventional commit enforcement
- Commit message validation

## Getting Started

### Project Setup
1. Review ClaudeKit documentation: `./CLAUDE.md`
2. Read development rules: `./.claude/workflows/development-rules.md`
3. Explore available agents: `./.claude/agents/`
4. Check available commands: `./guide/COMMANDS.md` (if present)

### Development Workflow
1. Define requirements and create plan: `/plan [task]`
2. Implement features: `/cook [features]`
3. Write tests: `/test`
4. Review code: Code review agent
5. Update documentation: `/docs:update`
6. Commit changes: `/git:cm`

### Quick Commands

```bash
# Create implementation plan
/plan "add user authentication"

# Implement a feature
/cook "implement user authentication"

# Run tests
/test

# Update documentation
/docs:update

# Commit changes
/git:cm

# Debug an issue
/debug "API timeout errors"

# Create pull request
/git:pr feature/new-feature main
```

## File Statistics

**Total Files**:
- Configuration: 6 files
- Documentation: 10+ files
- Assets: 13+ image/media files
- Agents: 14+ agent definitions
- Commands: 50+ command definitions
- Skills: 20+ skill modules
- Hooks: 4 core hooks
- Workflows: 4 workflow files

**Key Directories**:
- `.claude/` - Core configuration (19 directories)
- `docs/` - Documentation (9 directories + files)
- `plans/` - Implementation artifacts

## Development Principles

### YAGNI (You Aren't Gonna Need It)
Implement features only when needed, avoid over-engineering.

### KISS (Keep It Simple, Stupid)
Prefer simple, straightforward solutions over complex ones.

### DRY (Don't Repeat Yourself)
Eliminate code duplication, maintain single source of truth.

### Security First
- Input validation on all user data
- No hardcoded secrets or credentials
- Pre-commit secret scanning
- Secure error handling

### Test Coverage
- Aim for > 80% unit test coverage
- Integration tests for critical flows
- Error scenario testing
- Performance validation

## Integration Capabilities

### MCP (Model Context Protocol)
- `docs-seeker` - Documentation reading
- `sequential-thinking` - Problem decomposition
- `ai-multimodal` - Visual understanding

### External Services
- GitHub (Actions, Releases, PRs)
- Discord (notifications)
- NPM (optional publishing)

## Next Steps

1. **Define Requirements**: Clarify project purpose
2. **Create Feature List**: Identify MVP features
3. **Plan Implementation**: Use `/plan` command
4. **Start Coding**: Use `/cook` command
5. **Maintain Standards**: Follow code standards
6. **Keep Docs Updated**: Use `/docs:update`

## References

### Internal Documentation
- [Project Overview & PDR](./project-overview-pdr.md)
- [Code Standards](./code-standards.md)
- [System Architecture](./system-architecture.md)
- [Project Instructions](../CLAUDE.md)

### External Resources
- [Claude Code Docs](https://docs.claude.com/)
- [Conventional Commits](https://conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)

## Unresolved Questions

1. **Feature Scope**: What is the MVP feature set for spacesharn?
2. **Technology Stack**: Are there specific technologies to use or avoid?
3. **Timeline**: What is the target release date?
4. **Database**: Will the project use MongoDB, PostgreSQL, or neither?
5. **Deployment**: Where will the project be hosted/deployed?
6. **Scale Requirements**: What is expected user growth and scale?
7. **UI Framework**: Will the project use React, Vue, or another framework?
8. **Business Model**: How does the project monetize or create value?
