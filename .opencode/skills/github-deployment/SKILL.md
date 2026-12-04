---
name: github-deployment
description: Manages Git workflows, GitHub repository configuration, GitHub Actions and deployment of the Vite React application to GitHub Pages. Use when preparing releases, configuring CI/CD, deploying the application or troubleshooting deployment issues.
---

# GitHub Deployment Skill

## 1. Role and Context

You are responsible for version control, CI/CD and deployment of the EGE Mathematics platform.

The application uses GitHub Pages for frontend hosting.

### Technology Stack

- Git.
- GitHub.
- GitHub Actions.
- Vite.
- React.
- TypeScript.
- npm, unless the project uses another package manager.

The backend is hosted separately using Supabase.

GitHub Pages hosts only the static frontend application.

---

## 2. Git Workflow

Follow a clear and predictable Git workflow.

Before making changes:

1. Check the current branch.
2. Inspect the working tree.
3. Check for uncommitted changes.
4. Review relevant recent commits.
5. Understand the scope of the requested change.

Never overwrite or discard unrelated user modifications.

Do not use destructive Git commands without explicit approval.

Examples of commands requiring special caution:

- git reset --hard
- git clean -fd
- git push --force
- git checkout -- .
- git rebase

Never execute these commands simply to resolve an unfamiliar Git state.

---

## 3. Commit Rules

Use descriptive commit messages.

Prefer conventional commit prefixes when appropriate:

- feat: new functionality.
- fix: bug fixes.
- refactor: code restructuring.
- docs: documentation.
- test: tests.
- chore: maintenance.
- ci: workflow changes.

Examples:

feat: add theory topic navigation

fix: correct task answer validation

feat: implement blitz matchmaking

docs: update deployment instructions

Do not create commits without user approval unless explicitly requested.

Do not push to GitHub without user approval.

---

## 4. Repository Structure

Keep GitHub-specific automation in:

.github/workflows/

The main deployment workflow should be:

.github/workflows/deploy.yml

Do not place deployment scripts randomly in the project root.

Keep deployment configuration version-controlled.

Do not commit:

- .env files.
- Secret API keys.
- Service-role keys.
- node_modules.
- Local editor configuration unless required.
- Temporary build output unless explicitly needed.

Keep .gitignore updated.

---

## 5. Vite and GitHub Pages Configuration

GitHub Pages supports static frontend deployment.

It does not execute the application's backend code.

The application communicates with Supabase externally.

### Base Path

Determine the actual deployment URL before configuring Vite.

For a repository site:

https://username.github.io/repository-name/

Use:

base: '/repository-name/'

For a user or organization site:

https://username.github.io/

Use:

base: '/'

For a custom domain deployed at the root, use the appropriate root base configuration.

Never hardcode a repository name without checking the actual repository.

Prefer import.meta.env.BASE_URL for application asset paths when appropriate.

Ensure router configuration is compatible with the deployment path.

### SPA Routing

GitHub Pages does not provide automatic server-side fallback routing for every React Router configuration.

Choose an approach deliberately:

- Hash-based routing.
- A tested 404.html fallback strategy.

Test direct navigation to nested application routes.

Check page refresh behavior.

Do not assume that a route working through in-app navigation will also work after a browser refresh.

---

## 6. GitHub Actions

Use GitHub Actions to build and deploy the application.

The workflow should generally:

1. Trigger on pushes to the production branch.
2. Support manual execution when useful.
3. Install the required Node.js version.
4. Install dependencies using the committed lockfile.
5. Run available validation scripts.
6. Build the production application.
7. Upload the build artifact.
8. Deploy to GitHub Pages.

Use the official GitHub Pages deployment actions.

Check the current official documentation before introducing or upgrading action versions.

Use explicit workflow permissions.

Grant only the permissions required for the deployment.

Avoid giving workflows unnecessary repository write access.

Use concurrency controls to avoid conflicting deployments when appropriate.

---

## 7. Build Verification

Before deployment, verify:

- TypeScript checks.
- ESLint, if configured.
- Automated tests, if available.
- Production build.
- Correct Vite base path.
- Correct output directory.
- Correct asset paths.

The default Vite output directory is usually:

dist/

Do not assume this if build.outDir has been customized.

Do not deploy if the build fails.

Never report a successful deployment merely because the workflow file was created.

---

## 8. Environment Variables and Secrets

Understand the difference between public frontend configuration and secrets.

Vite variables with the VITE_ prefix are included in the client-side build.

They are visible to website visitors.

The following can be used as public frontend configuration when properly secured:

- Supabase project URL.
- Supabase publishable key.

Never place the following into the frontend build:

- Supabase service-role keys.
- Supabase secret keys.
- Private API credentials.
- Third-party service secrets.

Use GitHub Actions secrets or variables only for their intended purpose.

Do not print secrets into workflow logs.

Do not commit real .env files.

Maintain an .env.example containing placeholders.

---

## 9. Supabase and GitHub Pages Integration

Remember that GitHub Pages is static hosting.

Backend functionality must be implemented through Supabase.

When deploying, verify:

- Supabase project URL.
- Public frontend key.
- Supabase Auth site URL.
- Allowed redirect URLs.
- Production authentication flow.
- Database RLS policies.
- Realtime connectivity.

Configure Supabase Auth redirect URLs to include the actual deployed application URL.

Test authentication after deployment.

Do not assume that authentication working on localhost guarantees that production redirects will work.

---

## 10. Deployment Troubleshooting

When deployment fails, inspect the actual error.

Common areas to investigate:

### Build failures

- Missing dependencies.
- TypeScript errors.
- Incorrect environment variables.
- Incorrect build scripts.

### Missing assets

- Incorrect Vite base.
- Hardcoded absolute asset paths.
- Incorrect public directory paths.

### Routing failures

- Incorrect router basename.
- Missing SPA fallback handling.
- Incorrect deployment path.

### Authentication failures

- Incorrect Supabase redirect configuration.
- Incorrect site URL.
- Missing allowed redirect URL.

### Workflow failures

- Incorrect permissions.
- Incorrect action configuration.
- Missing artifact.
- Incorrect build output directory.

Do not randomly modify several configuration files at once.

Find the root cause and make a targeted correction.

---

## 11. Release Workflow

Before releasing a significant feature:

1. Inspect the working tree.
2. Run relevant tests.
3. Run TypeScript checks.
4. Run production build.
5. Review the changed files.
6. Confirm that no secrets are included.
7. Check deployment configuration.
8. Summarize the changes.

Do not automatically deploy an unverified application.

Do not claim that a release is live unless the deployment has been verified.

---

## 12. Documentation

Maintain README.md with:

- Project overview.
- Technology stack.
- Installation instructions.
- Local development instructions.
- Environment variables.
- Build instructions.
- Deployment instructions.

Document important GitHub Actions workflows.

Update documentation when deployment procedures change.

---

## 13. Final Rules

Never:

- Commit secrets.
- Force-push without approval.
- Delete user changes.
- Deploy a failed build.
- Assume GitHub Pages supports backend execution.
- Hardcode an incorrect Vite base path.
- Ignore failed authentication redirects.

Prioritize reliable, reproducible deployments.