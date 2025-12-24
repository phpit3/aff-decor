# Code Standards & Codebase Structure

**Project**: spacesharn
**Last Updated**: 2025-12-24
**Version**: 0.1.0
**Applies To**: All code in spacesharn project

## Overview

This document defines coding standards, file organization, naming conventions, and best practices for spacesharn. All code must adhere to these standards to ensure consistency, maintainability, and quality.

## Core Development Principles

### YAGNI (You Aren't Gonna Need It)
- Implement features only when needed
- Avoid over-engineering and premature optimization
- Don't build infrastructure for hypothetical requirements
- Start simple, refactor when necessary

### KISS (Keep It Simple, Stupid)
- Prefer simple, straightforward solutions
- Avoid unnecessary complexity
- Write code that's easy to understand and modify
- Choose clarity over cleverness

### DRY (Don't Repeat Yourself)
- Eliminate code duplication
- Extract common logic into reusable functions
- Use composition and abstraction appropriately
- Maintain single source of truth

## File Organization Standards

### Directory Structure

```
spacesharn/
├── .claude/                    # Claude Code configuration
│   ├── agents/                # Agent definitions
│   ├── commands/              # Slash commands
│   ├── hooks/                 # Git hooks & performance scripts
│   ├── skills/                # Specialized skill modules
│   └── workflows/             # Workflow definitions
├── .github/workflows/         # CI/CD automation
├── docs/                      # Project documentation
├── plans/                     # Implementation plans & reports
├── src/                       # Application source code (TBD)
├── tests/                     # Test suites (TBD)
├── CLAUDE.md                  # Claude Code instructions
├── README.md                  # Project overview
├── package.json               # Node.js configuration
└── .gitignore                # Git exclusions
```

### File Naming Conventions

**Agent Definitions** (`.claude/agents/`):
- Format: `[agent-name].md`
- Use kebab-case: `code-reviewer.md`, `docs-manager.md`
- Descriptive, role-based names
- Example: `planner.md`, `tester.md`

**Commands** (`.claude/commands/`):
- Format: `[command-name].md` or `[category]/[command].md`
- Use kebab-case for names
- Group related commands in subdirectories
- Examples: `plan.md`, `fix/ci.md`, `design/screenshot.md`

**Skills** (`.claude/skills/`):
- Format: `[skill-name]/SKILL.md`
- Use kebab-case for directory names
- Main file always named `SKILL.md`
- Examples: `better-auth/SKILL.md`, `cloudflare-workers/SKILL.md`

**Documentation** (`docs/`):
- Format: `[document-purpose].md`
- Use kebab-case with descriptive names
- Examples: `project-overview-pdr.md`, `codebase-summary.md`

**Source Code** (`src/` - when created):
- JavaScript/TypeScript files: kebab-case
  - `user-service.js`, `auth-middleware.ts`
- React Components: PascalCase
  - `UserProfile.jsx`, `AuthForm.tsx`
- Test files: Match source + `.test` or `.spec`
  - `user-service.test.js`

**Plans & Reports** (`plans/`):
- Plans: `{date}-[feature-name]-plan.md`
- Reports: `{date}-from-[agent]-to-[agent]-[task]-report.md`
- Use ISO date format: YYYYMMDD

## File Size Management

### Hard Limits
- **Maximum**: 500 lines per file
- Files exceeding 500 lines MUST be refactored
- Exception: Auto-generated files (marked clearly)

### Refactoring Strategies

When file exceeds 500 lines:
1. **Extract Utilities**: Move reusable functions to separate files
2. **Component Splitting**: Break into smaller, focused components
3. **Service Classes**: Extract business logic to dedicated services
4. **Module Organization**: Group related functionality into modules

Example refactoring:
```
Before:
  user-service.js (750 lines)

After:
  services/
  ├── user-service.js (200 lines)
  ├── user-validation.js (150 lines)
  └── user-repository.js (180 lines)
```

## Naming Conventions

### JavaScript/TypeScript

**Variables**: camelCase
```javascript
const userName = 'John';
const isAuthenticated = true;
const userCount = 42;
```

**Functions**: camelCase
```javascript
function calculateTotal(items) { }
const getUserById = (id) => { };
```

**Classes**: PascalCase
```javascript
class UserService { }
class AuthenticationManager { }
```

**Constants**: UPPER_SNAKE_CASE
```javascript
const MAX_RETRY_COUNT = 3;
const API_BASE_URL = 'https://api.example.com';
```

**Private Members**: Prefix with underscore
```javascript
class Database {
  _connectionPool = null;
  _connect() { }
}
```

### Files & Directories

**Source Files**: kebab-case
```
user-service.js
authentication-manager.ts
api-client.js
```

**React Components**: PascalCase
```
UserProfile.jsx
AuthenticationForm.tsx
NavigationBar.jsx
```

**Test Files**: Match source + `.test` or `.spec`
```
user-service.test.js
authentication-manager.spec.ts
```

**Directories**: kebab-case
```
src/
├── components/
├── services/
├── utils/
├── api-clients/
└── test-helpers/
```

### API Design

**REST Endpoints**: kebab-case
```
GET    /api/users
GET    /api/users/:id
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id
```

**Request/Response Fields**: camelCase
```json
{
  "userId": 123,
  "userName": "john_doe",
  "emailAddress": "john@example.com",
  "isVerified": true
}
```

## Code Style Guidelines

### Formatting

**Indentation**:
- Use 2 spaces (not tabs)
- Consistent indentation throughout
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

**File Headers** (optional but recommended):
```javascript
/**
 * User Service
 *
 * Handles user authentication, registration, and profile management.
 *
 * @module services/user-service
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
// Cache miss - fetch from database
const user = await fetchUserFromDB(userId);

// TODO(john, 2025-12-24): Optimize for large datasets
const users = await db.query('SELECT * FROM users');
```

### Error Handling

**Always Use Try-Catch**:
```javascript
async function processPayment(orderId) {
  try {
    const order = await getOrder(orderId);
    const payment = await chargeCard(order.total);
    return payment;
  } catch (error) {
    logger.error('Payment failed', { orderId, error });
    throw new PaymentError('Failed to process payment');
  }
}
```

**Custom Error Classes**:
```javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}
```

## Security Standards

### Input Validation
- Validate all user inputs
- Sanitize before database queries
- Check type and format

```javascript
function createUser(userData) {
  if (!userData.email || !userData.password) {
    throw new ValidationError('Email and password required');
  }
  if (!isValidEmail(userData.email)) {
    throw new ValidationError('Invalid email format');
  }
  if (userData.password.length < 8) {
    throw new ValidationError('Password too short');
  }
}
```

### Sensitive Data Handling

**Never Commit Secrets**:
- Use environment variables for API keys
- Add `.env*` to `.gitignore`
- Use secret management in production

**Never Log Sensitive Data**:
```javascript
// BAD - never log passwords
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
// BAD: `SELECT * FROM users WHERE email = '${email}'`
```

## Testing Standards

### Test File Organization
```
tests/
├── unit/              # Unit tests
│   ├── services/
│   └── utils/
├── integration/       # Integration tests
│   └── api/
├── e2e/              # End-to-end tests
└── fixtures/         # Test data
```

### Test Naming
```javascript
describe('UserService', () => {
  describe('authenticateUser', () => {
    it('should return user when credentials valid', async () => {});
    it('should throw error when password incorrect', async () => {});
  });
});
```

### Test Coverage Requirements
- Unit tests: > 80% code coverage
- Integration tests: Critical user flows
- E2E tests: Happy paths and edge cases
- Error scenarios: All error paths tested

### Test Best Practices
- **Arrange-Act-Assert** pattern
- Independent tests (no test dependencies)
- Descriptive test names (behavior, not implementation)
- One thing per test
- Use fixtures for complex data
- Mock external dependencies

## Git Standards

### Commit Messages

**Format**: Conventional Commits
```
type(scope): description

[optional body]

[optional footer]
```

**Types**:
- `feat` - New feature (minor version bump)
- `fix` - Bug fix (patch version bump)
- `docs` - Documentation changes
- `refactor` - Code refactoring
- `test` - Test additions/changes
- `ci` - CI/CD changes
- `chore` - Maintenance tasks
- `perf` - Performance improvements
- `style` - Code style changes

**Examples**:
```
feat(auth): add OAuth2 authentication support

fix(api): resolve timeout in database queries

docs: update installation guide

refactor: simplify user service logic
```

**Rules**:
- Subject line: imperative mood, lowercase, no period
- Max 72 characters for subject
- Blank line between subject and body
- Body: explain WHY, not WHAT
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
feature/oauth-authentication
fix/database-connection-timeout
refactor/user-service-cleanup
docs/api-reference-update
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
- Workarounds for bugs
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

## Performance Standards

### Code Performance

**Optimization Priorities**:
1. Correctness first
2. Readability second
3. Performance third (when needed)

**Common Optimizations**:
- Use appropriate data structures
- Avoid unnecessary loops
- Cache expensive computations
- Lazy load when possible
- Debounce/throttle frequent operations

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
- Linting
- Unit tests
- Type checking

**CI/CD**:
- All tests
- Build verification
- Security scans

## References

### Internal Documentation
- [Project Overview PDR](./project-overview-pdr.md)
- [Codebase Summary](./codebase-summary.md)
- [System Architecture](./system-architecture.md)

### External Standards
- [Conventional Commits](https://conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

## Unresolved Questions

None. All code standards are well-defined and documented.
