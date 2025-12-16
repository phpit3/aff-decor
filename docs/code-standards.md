# Code Standards & Codebase Structure

**Last Updated**: 2025-12-15
**Version**: 0.1.0
**Status**: Planning Phase
**Applies To**: All code within gocdecor project

## Overview

This document defines coding standards, file organization patterns, naming conventions, and best practices for the gocdecor project. All code must adhere to these standards to ensure consistency, maintainability, and quality.

## Core Development Principles

### YANGI (You Aren't Gonna Need It)
- Avoid over-engineering and premature optimization
- Implement features only when needed
- Don't build infrastructure for hypothetical future requirements
- Start simple, refactor when necessary

### KISS (Keep It Simple, Stupid)
- Prefer simple, straightforward solutions
- Avoid unnecessary complexity
- Write code that's easy to understand and modify
- Choose clarity over cleverness

### DRY (Don't Repeat Yourself)
- Eliminate code duplication
- Extract common logic into reusable functions/modules
- Use composition and abstraction appropriately
- Maintain single source of truth

## File Organization Standards

### Directory Structure (To Be Finalized)

```
gocdecor/
├── .claude/                         # Claude Code configuration
│   ├── agents/                      # Agent definitions (*.md)
│   ├── commands/                    # Slash commands (*.md)
│   ├── hooks/                       # Git hooks and scripts
│   ├── skills/                      # Reusable knowledge modules
│   └── workflows/                   # Workflow definitions
├── docs/                            # Project documentation
│   ├── assets/                      # Images and media
│   └── *.md                         # Documentation files
├── src/                             # Source code (structure TBD)
│   ├── components/                  # (if frontend)
│   ├── pages/                       # (if frontend)
│   ├── api/                         # (if backend)
│   ├── services/                    # Business logic
│   ├── utils/                       # Utility functions
│   └── types/                       # TypeScript types
├── tests/                           # Test suites
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── plans/                           # Implementation plans
├── .github/                         # GitHub workflows
├── .gitignore                       # Git ignore patterns
├── CLAUDE.md                        # Claude Code instructions
├── README.md                        # Project README
├── package.json                     # Node.js dependencies
└── LICENSE                          # License file
```

**Note**: The exact structure will be finalized during tech stack selection phase.

### File Naming Conventions

**Agent Definitions** (`.claude/agents/`, `.opencode/agent/`):
- Format: `[agent-name].md`
- Use kebab-case: `planner.md`, `code-reviewer.md`
- Descriptive, role-based names

**Commands** (`.claude/commands/`):
- Format: `[command-name].md` or `[category]/[command-name].md`
- Use kebab-case for names
- Group related commands in subdirectories

**Skills** (`.claude/skills/`):
- Format: `[skill-name]/SKILL.md`
- Use kebab-case for directory names
- Main file always named `SKILL.md`

**Documentation** (`docs/`):
- Format: `[document-purpose].md`
- Use kebab-case with descriptive names
- Examples: `project-overview-pdr.md`, `system-architecture.md`

**Reports** (`plans/<plan-name>/reports/`):
- Format: `YYMMDD-from-[agent]-to-[agent]-[task].md`
- Use date prefix for chronological sorting
- Clear source and destination agents

## File Size Management

### Hard Limits
- **Maximum file size**: 500 lines of code
- Files exceeding 500 lines MUST be refactored
- Exception: Auto-generated files (with clear marking)

### Refactoring Strategies

**When file exceeds 500 lines**:
1. Extract Utility Functions (move to separate `utils/` directory)
2. Component Splitting (break into smaller, focused components)
3. Service Classes (extract business logic to dedicated services)
4. Module Organization (group related functionality into modules)

## Naming Conventions

### Variables & Functions

**JavaScript/TypeScript**:
- **Variables**: camelCase
  ```javascript
  const userName = 'John Doe';
  const isAuthenticated = true;
  ```

- **Functions**: camelCase
  ```javascript
  function calculateTotal(items) { }
  const getUserById = (id) => { };
  ```

- **Classes**: PascalCase
  ```javascript
  class UserService { }
  class DesignProject { }
  ```

- **Constants**: UPPER_SNAKE_CASE
  ```javascript
  const MAX_RETRY_COUNT = 3;
  const API_BASE_URL = 'https://api.example.com';
  ```

- **Private Members**: Prefix with underscore
  ```javascript
  class Database {
    _connectionPool = null;
    _connect() { }
  }
  ```

### Files & Directories

**Source Files**:
- **JavaScript/TypeScript**: kebab-case
  ```
  user-service.js
  design-repository.ts
  portfolio-controller.js
  ```

- **React/Vue Components**: PascalCase
  ```
  UserProfile.jsx
  DesignGallery.tsx
  ProjectCard.vue
  ```

- **Test Files**: Match source file name + `.test` or `.spec`
  ```
  user-service.test.js
  design-repository.spec.ts
  ```

**Directories**: kebab-case
```
src/
├── components/
├── pages/
├── services/
├── utils/
├── api/
└── types/
```

### API Design (To Be Finalized)

**REST Endpoints**:
- Use kebab-case for URLs
- Plural nouns for collections
- Resource IDs in path parameters

```
GET    /api/designers
GET    /api/designers/:id
POST   /api/designers
PUT    /api/designers/:id
DELETE /api/designers/:id
GET    /api/projects/:projectId/images
```

**Request/Response Fields**:
- Use camelCase for JSON properties
```json
{
  "designerId": 123,
  "designerName": "Nguyen Van A",
  "emailAddress": "designer@example.com",
  "isVerified": true,
  "createdAt": "2025-12-15T00:00:00Z"
}
```

## Code Style Guidelines

### General Formatting

**Indentation**:
- Use 2 spaces (not tabs)
- Consistent indentation throughout file
- No trailing whitespace

**Line Length**:
- Preferred: 80-100 characters
- Hard limit: 120 characters
- Break long lines logically

**Whitespace**:
- One blank line between functions/methods
- Two blank lines between classes
- Space after keywords: `if (`, `for (`, `while (`
- No space before function parentheses: `function name(`

### Comments & Documentation

**File Headers** (recommended):
```javascript
/**
 * User Service
 *
 * Handles user authentication, registration, and profile management.
 *
 * @module services/user-service
 * @author Team
 * @version 1.0.0
 */
```

**Function Documentation**:
```javascript
/**
 * Authenticates a user with email and password
 *
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise<User>} Authenticated user object
 * @throws {AuthenticationError} If credentials are invalid
 */
async function authenticateUser(email, password) {
  // Implementation
}
```

**Inline Comments**:
- Explain WHY, not WHAT
- Complex logic requires explanation
- TODO comments include assignee and date
```javascript
// TODO(team, 2025-12-15): Optimize this query for large datasets
const designers = await db.query('SELECT * FROM designers');
```

### Error Handling

**Always Use Try-Catch**:
```javascript
async function processProject(projectId) {
  try {
    const project = await getProject(projectId);
    const result = await executeProject(project);
    return result;
  } catch (error) {
    logger.error('Project processing failed', { projectId, error });
    throw new ProjectError('Failed to process project', { cause: error });
  }
}
```

**Error Types**:
- Create custom error classes for domain errors
- Include context and cause
- Provide actionable error messages

```javascript
class DesignError extends Error {
  constructor(message, context) {
    super(message);
    this.name = 'DesignError';
    this.context = context;
  }
}
```

## Security Standards

### Input Validation

**Validate All Inputs**:
```javascript
function createDesignProject(projectData) {
  // Validate required fields
  if (!projectData.name || !projectData.designerId) {
    throw new ValidationError('Name and designer ID required');
  }

  // Sanitize inputs
  const name = sanitizeString(projectData.name);
  const designerId = parseInt(projectData.designerId, 10);

  // Validate formats
  if (name.length < 3 || name.length > 255) {
    throw new ValidationError('Project name must be 3-255 characters');
  }
}
```

### Sensitive Data Handling

**Never Commit Secrets**:
- Use environment variables for API keys, credentials
- Add `.env*` to `.gitignore`
- Use secret management systems in production

**Never Log Sensitive Data**:
```javascript
// BAD
logger.info('User login', { email, password });

// GOOD
logger.info('User login', { email });
```

**Sanitize Database Queries**:
```javascript
// Use parameterized queries
const user = await db.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
);

// Never concatenate user input
```

## Testing Standards

### Test File Organization

```
tests/
├── unit/                  # Unit tests
│   ├── services/
│   └── utils/
├── integration/           # Integration tests
│   └── api/
├── e2e/                   # End-to-end tests
└── fixtures/              # Test data
```

### Test Naming

```javascript
describe('DesignService', () => {
  describe('createProject', () => {
    it('should create project when data is valid', async () => {
      // Test implementation
    });

    it('should throw ValidationError when name is missing', async () => {
      // Test implementation
    });
  });
});
```

### Test Coverage Requirements

- **Unit tests**: > 80% code coverage
- **Integration tests**: Critical user flows
- **E2E tests**: Happy paths and edge cases
- **Error scenarios**: All error paths tested

### Test Best Practices

- **Arrange-Act-Assert** pattern
- **Independent tests** (no test dependencies)
- **Descriptive test names** (behavior, not implementation)
- **Test one thing** per test
- **Use fixtures** for complex test data
- **Mock external dependencies**

## Git Standards

### Commit Messages

**Format**: Conventional Commits
```
type(scope): description

[optional body]

[optional footer]
```

**Types**:
- `feat`: New feature (minor version bump)
- `fix`: Bug fix (patch version bump)
- `docs`: Documentation changes
- `refactor`: Code refactoring
- `test`: Test additions/changes
- `ci`: CI/CD changes
- `chore`: Maintenance tasks
- `perf`: Performance improvements
- `style`: Code style changes

**Examples**:
```
feat(portfolio): add image gallery to designer profile

Implements photo gallery with lazy loading.
Supports multiple image formats and compression.

Closes #123

---

fix(project): resolve timeout in project creation

Optimized database queries and added connection pooling.

---

docs: update API documentation
```

**Rules**:
- Subject line: imperative mood, lowercase, no period
- Max 72 characters for subject
- Blank line between subject and body
- Body: explain WHY, not WHAT
- Footer: reference issues, breaking changes
- No AI attribution or signatures

### Branch Naming

**Format**: `type/description`

**Types**:
- `feature/` - New features
- `fix/` - Bug fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates
- `test/` - Test improvements

**Examples**:
```
feature/portfolio-gallery
fix/image-upload-timeout
refactor/designer-service
docs/api-endpoints
test/integration-suite
```

### Pre-Commit Checklist

- ✅ No secrets or credentials
- ✅ No debug code or console.logs
- ✅ All tests pass locally
- ✅ Code follows style guidelines
- ✅ No linting errors
- ✅ Files under 500 lines
- ✅ Conventional commit message

## Documentation Standards

### Code Documentation

**Self-Documenting Code**:
- Clear variable and function names
- Logical code organization
- Minimal comments needed

**When to Comment**:
- Complex algorithms or business logic
- Non-obvious optimizations
- Workarounds for bugs/limitations
- Public API functions
- Configuration options

### Markdown Documentation

**Structure**:
```markdown
# Document Title

Brief overview paragraph

## Section 1

Content with examples

## Section 2

More content

## See Also

- [Related Doc](./related.md)
```

**Formatting**:
- Use ATX-style headers (`#`, `##`, `###`)
- Code blocks with language specification
- Tables for structured data
- Lists for sequential items
- Links for cross-references

## Technology Stack Standards (To Be Defined)

When the technology stack is selected, this section will be updated with:
- Language-specific style guides (ESLint, Prettier configs, etc.)
- Framework-specific conventions (React hooks, etc.)
- Database schema and ORM patterns
- API client and SDK standards
- Deployment and DevOps standards

## Quality Assurance

### Code Review Checklist

**Functionality**:
- ✅ Implements required features
- ✅ Handles edge cases
- ✅ Error handling complete
- ✅ Input validation present

**Code Quality**:
- ✅ Follows naming conventions
- ✅ Adheres to file size limits
- ✅ DRY principle applied
- ✅ KISS principle followed
- ✅ Well-structured and organized

**Security**:
- ✅ No hardcoded secrets
- ✅ Input sanitization
- ✅ Proper authentication/authorization
- ✅ Secure dependencies

**Testing**:
- ✅ Unit tests included
- ✅ Integration tests for flows
- ✅ Edge cases tested
- ✅ Error paths covered

**Documentation**:
- ✅ Code comments where needed
- ✅ API documentation updated
- ✅ README updated if needed
- ✅ Changelog entry added

## Enforcement

### Automated Checks

**Pre-Commit**:
- Commitlint (conventional commits)
- Secret scanning
- File size validation

**Pre-Push**:
- Linting (ESLint, Prettier)
- Unit tests
- Type checking

**CI/CD**:
- All tests
- Build verification
- Coverage reports
- Security scans

### Manual Review

**Code Review Focus**:
- Architecture and design decisions
- Complex logic correctness
- Security implications
- Performance considerations
- Maintainability and readability

## Exceptions

**When to Deviate**:
- Performance-critical code (document reasons)
- External library constraints
- Generated code (mark clearly)
- Legacy code (plan refactoring)

**Documentation Required**:
```javascript
/**
 * EXCEPTION: File exceeds 500 lines
 * REASON: Critical performance optimization requires monolithic structure
 * TODO: Refactor when performance is no longer critical
 * DATE: 2025-12-15
 */
```

## References

### Internal Documentation
- [Project Overview PDR](./project-overview-pdr.md)
- [System Architecture](./system-architecture.md)
- [Codebase Summary](./codebase-summary.md)

### External Standards
- [Conventional Commits](https://conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [Keep a Changelog](https://keepachangelog.com/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

## Notes

- Tech stack-specific standards will be added once technology decisions are finalized
- This document will be updated as the project evolves
- All team members must be familiar with these standards before coding

## Unresolved Questions

1. **Tech Stack**: Which JavaScript framework for frontend? (React, Vue, Svelte, etc.)
2. **Backend Language**: Node.js, Python, or another language?
3. **Database**: PostgreSQL, MongoDB, or another database?
4. **Linting Tools**: Exact ESLint and Prettier configurations?
5. **Testing Framework**: Jest, Vitest, or another test runner?
6. **ORM/Query Builder**: Which ORM for database operations?
7. **Authentication Library**: Which auth library/approach?
8. **Styling**: Tailwind CSS, styled-components, or another CSS approach?
