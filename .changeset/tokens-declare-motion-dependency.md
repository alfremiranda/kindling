---
"@ds/tokens": patch
---

`scripts/build.mjs` imports `motion` (for spring-to-`linear()` easing conversion on motion tokens) but the package never declared it as a dependency — it only resolved locally by accident, hoisted from `@ds/motion`'s own dependency on the same package. A clean install (CI's `bun install --frozen-lockfile`, or a fresh clone) doesn't guarantee that hoisting, and `bun run --filter @ds/tokens build:check` failed on `origin/main`'s CI with `ERR_MODULE_NOT_FOUND: Cannot find package 'motion'` as a result. `motion` is now `@ds/tokens`' own `devDependency`, matching the version range `@ds/motion` already uses.
