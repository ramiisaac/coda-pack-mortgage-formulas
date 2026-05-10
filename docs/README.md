# mortgage-formulas docs

Internal documentation for the Mortgage Formulas Coda Pack.

| File | Audience | Contents |
| --- | --- | --- |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Maintainers | Layering, factories, calculation pipeline, error contract, design principles. |
| [`LIB.md`](./LIB.md) | Maintainers | `src/lib` domain modules: what exists, what is planned, how to add a module. |
| [`PACK.md`](./PACK.md) | Maintainers | `src/pack` adapter layer: formula registration patterns, schemas, formatting strategies, and per-domain formula catalog. |
| [`api/`](./api) | Maintainers | Auto-generated TypeDoc reference. Local-only (gitignored); regenerate with `pnpm generate:docs`. |

End-user usage of the pack lives in the top-level [`README.md`](../README.md).
