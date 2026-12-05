# Frontend Guidance (`web/`)

These rules apply to the SvelteKit/TypeScript frontend. They add to the repository-wide policy in the root `AGENTS.md`; on frontend-specific questions this file wins.

## Visual workflow

Follow the [delivery workflow](../WORKFLOW.md) and keep the discussion proportional to the change.
For ordinary screen work, read the [UI guide](../docs/designs/ui/DESIGN.md), then the screen's design and pictures.
Use the [prototype](../docs/designs/ui/prototype.html) where it still reflects behaviour and motion.
Follow the [frontend design system](../docs/designs/2026-10-31-frontend-design-system-design.md) for tooling and
component decisions.

`ui-ux-pro-max` is an optional toolbox for new visual directions or UX audits, not an authority for routine UI work.
Use `design-system` for work that needs help with shared tokens, states or variants, and `ui-styling` when the task
needs styling guidance. Check the current harness's installed skills before relying on any of them. None overrides
the approved design or existing product conventions.

Before adding a component, search `web/src/lib/components/ui/` and inspect the consumers of likely candidates.
Reuse or extend an existing primitive where appropriate. If a new shared component is needed, explain in the PR why
existing primitives do not fit.

- **A reusable component:** inspect its variants and consumers before editing. When the maintainer wants to tune it visually, share a direct local Storybook link early and iterate on the real component there. If Storybook or a suitable story is unavailable, show the component in the app instead. Change a shared default when its uses should change together; check the affected states and a representative use in the app.
- **A screen or journey:** if buttons crowd a toolbar on a phone, fix the toolbar rather than shrinking buttons
  across the site. For meaningful visual or interaction changes, exercise the affected behaviour with Playwright in the
  running product at mobile and desktop widths using synthetic data. Report the widths, what you compared and the result
  in the PR; attach screenshots or clips when they help explain the outcome. No blanket snapshot suite is needed.
- **A new screen with stale mockups:** the issue's approved mockup defines layout and behaviour. Use a comparable
  screen in the running product for shared components, tokens and interactions. If these references materially
  conflict, ask for a decision rather than redesigning the product by accident.
- **A new page, redesign or UX audit:** the existing design is a baseline, not the required outcome of an explicitly requested audit. Inspect the actual journeys and show what works or falls short. For a new page or significant redesign, show the proposed visual direction and get approval before implementing it.

## Implementation conventions

- Svelte components are named in PascalCase everywhere, including `src/lib/components/ui/`: each primitive lives in a PascalCase folder (`ui/PageShell/PageShell.svelte`) next to its `PageShell.test.ts` and `PageShellHarness.test.svelte`. Plain TypeScript modules (`menu.ts`, `toasts.svelte.ts`) stay camelCase.
- Every user-visible text, including `aria-label`, `alt` and `title`, is a Paraglide message (`m.*` from `#lib/paraglide/messages.js`) with an entry in both `messages/en.json` and `messages/fr.json`; plurals use a `*` catch-all variant. Format dates with the helpers in `#lib/gallery/format.js` and `getLocale()`, never a fixed locale. Run `pnpm --dir web paraglide` after editing messages.
- Use `pnpm`; run commands from the repository root with `pnpm --dir web <script>`.
- Match the existing tooling configuration (`prettier`, `eslint`, `svelte-check`, `vitest`); lint and type checks run with zero warnings.

Command reference:

- Format check: `pnpm --dir web format:check` (`pnpm --dir web format` to fix)
- Lint: `pnpm --dir web lint`
- Type check: `pnpm --dir web check`
- Unit tests: `pnpm --dir web test`
- Build: `pnpm --dir web build`
- Dependency audit: `pnpm --dir web audit --prod`
- All of the above except audit: `pnpm --dir web verify`
- End-to-end auth tests (need a running stack, see `README.md`): `pnpm --dir web test:auth`
