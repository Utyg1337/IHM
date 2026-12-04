# AGENTS.md

# 1. PROJECT OVERVIEW

## Project
Educational platform for preparing for the Russian
Unified State Exam in Advanced Mathematics
(ЕГЭ по профильной математике).

## Main goals
- Provide structured mathematical theory.
- Store and organize ЕГЭ problems.
- Provide interactive problem-solving practice.
- Implement competitive multiplayer Blitz mode.
- Track student progress and statistics.
- Provide user profiles and achievements.

## Application language
Russian.

# 2. TECHNOLOGY STACK

## Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

## Backend
- Supabase
- PostgreSQL
- Supabase Auth
- Supabase Realtime
- Supabase Edge Functions

## Deployment
- GitHub
- GitHub Actions
- GitHub Pages

# 3. PROJECT ARCHITECTURE

Use feature-based architecture.

Main application modules:

- features/theory
- features/practice
- features/blitz
- features/statistics
- features/profile

Folder responsibilities:

- components/ — reusable UI components.
- pages/ — application pages.
- features/ — independent business features.
- hooks/ — reusable React hooks.
- services/ — API and database communication.
- lib/ — library configurations.
- types/ — shared TypeScript types.
- utils/ — helper functions.

Keep business logic separate from UI components.

Avoid unnecessary abstractions and duplicated code.

# 4. CODE QUALITY

- Use TypeScript.
- Avoid `any`.
- Prefer functional React components.
- Follow consistent naming conventions.
- Write reusable components.
- Handle loading and error states.
- Remove unused imports and variables.
- Keep components reasonably small.

# 5. DESIGN AND UI

The application should have:

- Modern educational design.
- Clear navigation.
- Responsive layout.
- Consistent typography.
- Reusable UI components.
- Accessible color contrast.
- Subtle animations.

All user-facing interface text must be in Russian.

Prioritize usability over unnecessary visual effects.

# 6. MATHEMATICS CONTENT

The platform is designed for ЕГЭ профильная математика.

Organize educational materials according to
the official exam task structure.

Each problem should support:

- Unique ID.
- ЕГЭ task number.
- Topic.
- Difficulty.
- Problem statement.
- Answer format.
- Correct answer.
- Detailed solution.
- Optional image.
- Mathematical formulas.

Use KaTeX for mathematical formulas.

Verify mathematical solutions before adding
problems to the database.

Never invent mathematical facts or formulas.

# 7. DATABASE AND SUPABASE

Use Supabase PostgreSQL as the main database.

Requirements:

- Use SQL migrations.
- Maintain relational integrity.
- Use appropriate indexes.
- Apply Row Level Security.
- Keep database queries inside services.
- Separate database types from UI types.

Never expose service-role keys in frontend code.

Never trust the client to validate competitive
game results or award points.

# 8. BLITZ MODE

Blitz is a competitive multiplayer feature.

It should support:

- Matchmaking.
- Private rooms.
- Multiplayer sessions.
- Synchronized rounds.
- Timers.
- Answer validation.
- Score tracking.
- Match history.
- Reconnection after disconnection.

Use Supabase Realtime where appropriate.

All important game-state transitions and scoring
must be validated by trusted server-side logic.

# 9. SECURITY

- Never commit API secrets.
- Never expose service-role keys.
- Use environment variables.
- Validate user input.
- Apply RLS policies.
- Validate sensitive operations server-side.

# 10. DEVELOPMENT WORKFLOW

Before implementing a feature:

1. Inspect the existing project.
2. Understand the current architecture.
3. Identify affected files.
4. Prepare an implementation plan.
5. Implement in small steps.
6. Test the changes.
7. Fix introduced errors.

Do not rewrite existing code unnecessarily.

Do not remove existing functionality without approval.

# 11. TESTING AND VERIFICATION

After implementation:

- Run TypeScript checks.
- Run ESLint if configured.
- Run relevant tests.
- Run production build.

Never claim that functionality works
without verifying it.

# 12. GIT AND DEPLOYMENT

Use meaningful commit messages.

Do not commit:

- .env files.
- API secrets.
- Service-role keys.
- Unnecessary build artifacts.

Do not push changes to GitHub
without user approval.

GitHub Pages is the frontend hosting platform.

Supabase provides backend functionality.

# 13. COMMUNICATION

Explain important architectural decisions.

For large changes, provide an implementation plan.

Prefer maintainable and scalable solutions.

Do not overengineer simple features.