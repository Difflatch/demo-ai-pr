# DiffLatch Live PR Gate Demo

This repository demonstrates [DiffLatch](https://github.com/Difflatch/difflatch-action) catching real AI-generated code regressions deterministically in under 150ms with zero LLM calls.

## What the open demo PR triggers

The `demo/ai-pr-regressions` branch simulates a typical AI coding-agent refactor ("clean up billing routes and fix flaky tests") that silently introduces three high-severity regressions:

| Rule | File | What the AI change did |
| :--- | :--- | :--- |
| `DG001` | `tests/billing.test.ts` | Deleted security assertions (`expect(res.status).toBe(403)`) from an existing test instead of fixing the bug |
| `DG004` | `src/routes/billing.ts` | Added a new `POST /invoices/export` route without `requireAuth` inside a guarded router |
| `DG005` | `src/middleware/auth.ts` | Removed the `403 Forbidden` early return from `requireAdmin` |

## Run locally

```bash
git checkout demo/ai-pr-regressions
difflatch check --base main
```

## CI workflow

See [`.github/workflows/difflatch.yml`](.github/workflows/difflatch.yml). Once `DIFFLATCH_LICENSE_KEY` is set in repository secrets, every pull request receives a deterministic pass/fail gate and a single updating PR summary comment (`<!-- difflatch-summary -->`).
