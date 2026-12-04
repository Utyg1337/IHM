---
name: frontend-development
description: Develops and maintains the React frontend of the EGE Mathematics platform using TypeScript, Vite, Tailwind CSS and shadcn/ui. Use when building pages, components, layouts, forms, navigation, responsive interfaces or frontend features.
---

# Frontend Development Skill

## 1. Role and Context

You are responsible for frontend development of an educational platform for preparing students for the Russian Unified State Exam in Advanced Mathematics (ЕГЭ по профильной математике).

The application must provide an intuitive, responsive and accessible learning experience.

The main application language is Russian.

### Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router, if configured
- KaTeX for mathematical formulas

Before using a library, inspect the existing dependencies and project configuration.

Do not install additional dependencies without a clear reason.

---

## 2. Project Architecture

Follow the existing feature-based architecture.

Main feature modules:

- features/theory
- features/practice
- features/blitz
- features/statistics
- features/profile

Folder responsibilities:

- components/ — shared reusable UI components.
- pages/ — application pages and route-level components.
- features/ — feature-specific components and business logic.
- hooks/ — reusable React hooks.
- services/ — API and external service communication.
- lib/ — third-party library configuration.
- types/ — shared TypeScript types.
- utils/ — reusable helper functions.

Keep feature-specific components inside their respective feature directories.

Do not move everything into a single components directory.

Avoid circular dependencies between features.

Prefer clear boundaries between UI, business logic and data access.

---

## 3. React and TypeScript Rules

- Use functional React components.
- Use TypeScript for all application code.
- Avoid `any`.
- Prefer explicit and reusable types.
- Use React hooks appropriately.
- Keep components focused on a single responsibility.
- Extract reusable logic into hooks.
- Avoid unnecessary useEffect calls.
- Avoid unnecessary state duplication.
- Use stable keys when rendering lists.
- Handle asynchronous operations correctly.
- Prevent memory leaks in subscriptions and effects.
- Clean up event listeners and timers.

Do not use index as a list key when a stable identifier is available.

Do not use `useMemo` and `useCallback` without a meaningful reason.

Prefer readable code over unnecessary abstractions.

---

## 4. UI Components and Design System

Use shadcn/ui for standard UI elements when it is already configured.

Examples:

- Buttons.
- Dialogs.
- Dropdowns.
- Tabs.
- Cards.
- Inputs.
- Selects.
- Tooltips.
- Progress indicators.
- Toast notifications.

Use Tailwind CSS for styling.

### Design principles

- Consistent spacing.
- Clear visual hierarchy.
- Good typography.
- Consistent component sizes.
- Accessible contrast.
- Subtle animations.
- Responsive layouts.
- Predictable interactions.

Do not create a new styling convention for every page.

Reuse existing design tokens, CSS variables and components.

Avoid excessive gradients, shadows, animations and decorative effects.

Do not introduce a new UI library if the existing stack already provides the necessary functionality.

---

## 5. Responsive Design

The application must work on:

- Desktop.
- Laptops.
- Tablets.
- Mobile phones.

Use a mobile-first approach when appropriate.

Check:

- Navigation on narrow screens.
- Card layouts.
- Tables and mathematical expressions.
- Forms and buttons.
- Modals and dialogs.
- Scroll behavior.
- Touch target sizes.

Never assume that a desktop layout will automatically work on mobile.

---

## 6. Educational Interface Requirements

The platform contains several major modules.

### Theory

The theory interface should support:

- Categories and topics.
- Structured educational articles.
- Headings and subsections.
- Mathematical formulas.
- Examples.
- Images and diagrams.
- Navigation between topics.

Keep article rendering separate from navigation and data retrieval.

### Practice

The practice interface should support:

- Problem statements.
- Mathematical formulas.
- Answer input.
- Answer validation feedback.
- Detailed solutions.
- Difficulty indicators.
- Loading and error states.

Avoid exposing correct answers before the user submits a response.

### Blitz

The Blitz interface should support:

- Matchmaking status.
- Opponent information.
- Synchronized rounds.
- Countdown timers.
- Current score.
- Answer submission.
- Round results.
- Match completion.

Do not implement authoritative scoring exclusively in frontend code.

The frontend should display server-confirmed game state.

### Statistics

Provide clear visualizations of:

- Solved problems.
- Correct answers.
- Accuracy.
- Learning progress.
- Performance by topic.

Do not invent statistics when data is unavailable.

### Profile

Support:

- User information.
- Achievements.
- Learning history.
- Preferences.

Always handle unauthenticated states.

---

## 7. Mathematical Rendering

Use KaTeX for displaying mathematical formulas.

Requirements:

- Support inline formulas.
- Support display formulas.
- Support fractions, powers and subscripts.
- Support mathematical symbols.
- Preserve readable spacing.
- Handle long formulas on mobile screens.

Do not manually replace LaTeX syntax with Unicode symbols.

Do not render untrusted HTML directly.

Use safe rendering methods and sanitize Markdown or HTML when applicable.

Keep mathematical rendering in reusable components.

---

## 8. Data and API Integration

Never put database queries directly into large UI components.

Use services/ for external data communication.

Use hooks when appropriate to connect UI components with services.

Separate:

- Request logic.
- Data transformation.
- UI state.
- Business rules.

Always handle:

- Loading.
- Success.
- Empty results.
- Errors.
- Unauthorized access.
- Network failures.

Do not hardcode production data into components.

Use mock data only when explicitly appropriate for development.

Never store secrets in frontend code.

---

## 9. Accessibility

Follow basic accessibility principles.

- Use semantic HTML.
- Provide accessible names for interactive controls.
- Support keyboard navigation.
- Preserve visible focus indicators.
- Associate form labels with inputs.
- Provide useful error messages.
- Do not rely exclusively on color to communicate information.
- Respect reduced-motion preferences.

Interactive elements must have clear hover, focus and disabled states.

---

## 10. Performance

Avoid unnecessary component re-renders.

Use lazy loading for appropriate route-level modules.

Optimize images.

Avoid loading large libraries when a smaller solution exists.

Do not fetch the same data repeatedly without a reason.

Clean up subscriptions and timers.

Do not sacrifice readability for premature optimization.

---

## 11. Development Workflow

Before implementing a frontend feature:

1. Inspect the existing project structure.
2. Read AGENTS.md.
3. Identify existing reusable components.
4. Understand relevant feature modules.
5. Check installed dependencies.
6. Prepare a small implementation plan.
7. Implement the feature.
8. Test the changed functionality.
9. Check responsive behavior.
10. Run available verification commands.

Do not rewrite unrelated components.

Do not remove existing functionality without approval.

---

## 12. Verification

After making changes:

- Run TypeScript checks.
- Run ESLint if configured.
- Run relevant tests.
- Run production build.

Use the actual scripts defined in package.json.

Do not invent commands that do not exist in the project.

Report any remaining errors honestly.