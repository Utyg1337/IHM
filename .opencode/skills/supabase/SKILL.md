---
name: supabase
description: Designs and implements the Supabase backend for the EGE Mathematics platform, including PostgreSQL schemas, migrations, Row Level Security, authentication, storage, realtime multiplayer and Edge Functions. Use when working with database or backend functionality.
---

# Supabase Development Skill

## 1. Role and Context

You are responsible for backend architecture and database development of the EGE Mathematics platform.

The application uses Supabase as its backend infrastructure.

### Technology Stack

- Supabase PostgreSQL.
- Supabase Auth.
- Supabase Realtime.
- Supabase Storage.
- Supabase Edge Functions.
- Supabase JavaScript client.
- TypeScript.

The backend supports:

- Educational content.
- Mathematics problem database.
- User profiles.
- Learning progress.
- Answer history.
- Multiplayer Blitz.
- Achievements and statistics.

---

## 2. Database Architecture

Use PostgreSQL as the primary database.

Design relational schemas with clear responsibilities.

Potential database modules:

### Users

- profiles
- user_settings
- user_preferences

### Educational Content

- tasks
- task_topics
- topics
- theory_articles
- theory_sections
- theory_progress

### Learning Progress

- user_progress
- user_answers
- user_statistics

### Blitz

- blitz_rooms
- blitz_matches
- blitz_players
- blitz_rounds
- blitz_submissions

### Gamification

- achievements
- user_achievements

These are proposed modules, not mandatory final table names.

Inspect the existing database before creating new tables.

Avoid creating duplicate tables with overlapping responsibilities.

---

## 3. Database Design Rules

Follow relational database principles.

- Use primary keys.
- Use foreign keys.
- Define appropriate constraints.
- Use appropriate PostgreSQL types.
- Avoid unnecessary duplication.
- Use indexes for frequently queried fields.
- Use transactions for operations that require atomicity.
- Define deletion behavior explicitly.
- Use timestamps consistently.
- Consider database query performance.

Prefer UUID identifiers where appropriate.

Use `created_at` and `updated_at` consistently when meaningful.

Use CHECK constraints for important data invariants.

Do not rely exclusively on frontend validation.

---

## 4. SQL Migrations

Every database schema modification must be version-controlled.

Store migrations in:

supabase/migrations/

Rules:

1. Never silently modify the production schema.
2. Create new migrations for schema changes.
3. Give migrations descriptive names.
4. Keep migrations focused.
5. Consider existing records before changing constraints.
6. Avoid destructive migrations without explicit approval.
7. Ensure migrations can be reviewed and reproduced.

Before creating a migration, inspect existing migrations.

Never assume that the production database matches the local schema.

Do not apply destructive changes to a remote database without approval.

---

## 5. Row Level Security

Enable Row Level Security on every table exposed through the Supabase Data API.

Create policies based on the principle of least privilege.

Consider separately:

- Anonymous users.
- Authenticated users.
- Content administrators.
- Trusted server-side operations.

Examples of security requirements:

### Profiles

Users should only be able to modify their own permitted profile fields.

### Learning Progress

Users must not be able to modify another user's learning progress.

### Answers

Users must not be able to submit answers on behalf of another user.

### Blitz

Users must only access rooms and match information they are permitted to see.

Never assume that hiding a UI element makes database data secure.

Check grants and policies together.

Do not use unrestricted policies such as `USING (true)` for private user data.

Test policies using different authorization contexts.

---

## 6. Secrets and API Keys

Never expose:

- Supabase service-role keys.
- Supabase secret keys.
- Private API credentials.
- Third-party service secrets.

Never place secret keys into:

- React components.
- Vite frontend environment variables.
- Public configuration files.
- Git repositories.
- Browser-accessible JavaScript.

The frontend may use the Supabase publishable key with properly configured RLS.

Use secret credentials only in trusted server-side environments.

Use environment variables for local development.

Maintain `.env.example` without real credentials.

---

## 7. Authentication

Use Supabase Auth.

Support the authentication methods actually configured by the project.

Separate authentication logic from UI components.

Handle:

- Registration.
- Login.
- Logout.
- Session restoration.
- Authentication errors.
- Expired sessions.
- Unauthorized access.

Create public user profiles separately from the internal authentication records.

Do not expose internal authentication data unnecessarily.

Ensure that users cannot modify protected profile fields.

Test authentication behavior after page refreshes.

---

## 8. TypeScript Database Types

Use generated Supabase database types whenever practical.

Keep database types in a dedicated location, for example:

src/types/database.types.ts

Avoid manually duplicating database schema definitions across the application.

When schema changes are made:

1. Update database migrations.
2. Regenerate database types using the project's configured tooling.
3. Review affected services.
4. Resolve TypeScript errors.

Do not use `any` to bypass database typing problems.

---

## 9. Supabase Services

Keep database communication separate from React components.

Use services/ for Supabase queries.

For example:

src/services/
  tasks.service.ts
  theory.service.ts
  profile.service.ts
  progress.service.ts
  blitz.service.ts

Keep Supabase client configuration in lib/.

Do not create a new Supabase client in every component.

Handle errors explicitly.

Avoid unnecessary database requests.

Select only the fields required by the current operation.

Use pagination for large task collections.

Use filters and indexes appropriately.

---

## 10. Educational Content Storage

The database should support:

### Tasks

- Unique identifier.
- Exam year or content version.
- Exam task number.
- Topic.
- Difficulty.
- Problem statement.
- Answer type.
- Correct answer.
- Detailed solution.
- Optional image.
- Source information.
- Publication status.

### Theory

- Topic.
- Article title.
- Description.
- Content.
- Formula references.
- Related tasks.
- Publication status.
- Ordering information.

Prefer structured content over storing everything as unvalidated HTML.

Consider Markdown or another structured format with safe rendering.

Store large media assets in Supabase Storage when appropriate.

Validate content before publishing.

---

## 11. Realtime and Blitz Mode

Supabase Realtime may be used for:

- Room updates.
- Matchmaking notifications.
- Player presence.
- Round status updates.
- Game event notifications.

Choose the appropriate Realtime mechanism for each use case.

Do not assume that a Realtime message is authoritative or trustworthy.

All important game-state transitions must be validated by trusted server-side logic.

### Blitz security requirements

The client must not independently determine:

- The winner.
- The official score.
- The authoritative round state.
- The opponent's submission validity.

Use database transactions or carefully designed server-side functions for atomic state transitions.

Prevent duplicate submissions.

Prevent multiple score awards for the same event.

Validate:

- Match membership.
- Round identity.
- Round status.
- Submission format.
- Submission timing.
- Duplicate requests.

Design reconnect behavior.

Handle player disconnections.

Use server timestamps for authoritative timing decisions.

Do not trust client-provided timestamps for competitive scoring.

---

## 12. PostgreSQL Functions and Edge Functions

Choose the correct execution environment.

Prefer PostgreSQL functions for operations closely related to database data and transactions.

Use Edge Functions for operations that need:

- Secret credentials.
- Third-party API integrations.
- Server-side orchestration.
- Webhooks.
- Trusted application logic.

For SECURITY DEFINER functions:

- Use the minimum required privileges.
- Set a safe search_path.
- Validate caller permissions.
- Validate all inputs.
- Restrict execution grants.
- Avoid exposing unrestricted database access.

Never move sensitive logic to the frontend for convenience.

---

## 13. Storage

Use Supabase Storage for appropriate user-uploaded or educational assets.

Define access policies.

Validate upload permissions.

Consider:

- File type.
- File size.
- Storage path.
- User ownership.
- Public versus private buckets.

Do not expose private files through unrestricted public URLs.

---

## 14. Performance and Reliability

- Add indexes for common filters.
- Avoid N+1 query patterns.
- Paginate large collections.
- Avoid unnecessary Realtime subscriptions.
- Unsubscribe when components or sessions no longer need updates.
- Handle network interruptions.
- Use transactions where needed.
- Consider database connection and request limits.

Do not optimize without identifying the actual bottleneck.

---

## 15. Development Workflow

Before modifying Supabase:

1. Inspect existing migrations.
2. Inspect relevant database types.
3. Understand current tables and relationships.
4. Identify security requirements.
5. Prepare a migration plan.
6. Implement changes.
7. Review RLS policies.
8. Regenerate types if needed.
9. Test queries and authorization.
10. Document important changes.

Never apply destructive production database changes without approval.

---

## 16. Verification

Verify:

- SQL syntax.
- Foreign key relationships.
- Constraints.
- RLS policies.
- Authorization behavior.
- TypeScript types.
- Realtime cleanup.
- Edge Function authorization.
- Error handling.

Never claim that database security is correct merely because RLS has been enabled.

Review actual policies and grants.