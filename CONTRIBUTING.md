# Contributing Guide

## Quick Start

1. Install deps: `pnpm install`
2. Build: `pnpm build`
3. Generate docs (optional): `pnpm docs`
4. Develop domain logic under `src/lib/*`. Avoid SDK or IO here.
5. Surface new capabilities via modular formula registration under `src/pack/formulas`.

## Architectural Guardrails

- Domain (lib) is pure & deterministic – no network, no logging side effects.
- All new derived fields belong in the corresponding `create<Entity>` factory.
- Mortgage program additions modify only `mortgages/config/mortgageProgramConfig.ts`.
- Avoid duplicating numeric constants – centralize in `lib/config/constants.ts`.
- Use existing validators; extend `ValidationError` for new categories if required.

## Adding a New Formula

1. Ensure underlying calculation exists in `src/lib`.
2. Create `src/pack/formulas/<group>.ts` with `export function register<Group>Formulas(pack) { ... }`.
3. Import & invoke the registration function in `pack/pack.ts`.
4. If returning structured objects, define / extend a schema in `schemas.ts`.
5. Wrap domain calls in try/catch converting `ValidationError` to `UserVisibleError`.

## Validation & Errors

Throw `ValidationError` early; never return partially constructed domain objects. Pack layer converts to user-visible messages. Do not throw generic `Error` for user mistakes.

## Formatting

Use the `NumberFormatContext` + strategies instead of ad-hoc `toFixed` logic. Add new strategies in `pack/helpers.ts` if necessary.

## Docs

Public APIs (factories & helpers) should have concise JSDoc comments (purpose, params, returns). Run `pnpm docs` to regenerate TypeDoc output.

## Style

Follow existing TypeScript style. No `any` unless temporarily required with justification (add a TODO). Prefer explicit interfaces over wide untyped objects.

## Testing (Future)

Although unit tests are presently deferred, structure code to be testable: pure functions, small modules, deterministic outputs. Add tests under `src/tests/**` when testing phase begins.

## PR Checklist

- [ ] Domain logic isolated from pack layer
- [ ] No duplicate constants / logic
- [ ] Factory extended for new derived fields (not ad-hoc calculation in formula)
- [ ] Validation added where inputs expanded
- [ ] Schemas updated (if user-facing shape changes)
- [ ] Docs regenerated (if public API changed)

## Release (Pack)

Use `pnpm upload` / `pnpm release` with a local (uncommitted) `.coda.json` API key. Never commit credentials.

## Communication

Keep changes small & cohesive. Document rationale for non-obvious decisions in PR description or `TASKS.md` deviations section.
