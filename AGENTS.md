# Rudra Automation — Project Instructions

This project is an independent TanStack Start application for Rudra Automation.

## Database

- Supabase is used for application data.
- Do not expose server-side Supabase secrets in browser code.
- Keep `SUPABASE_SERVICE_ROLE_KEY` server-side only.
- Client-side Supabase configuration must use the appropriate `VITE_` variables.
- Do not modify the database schema unless the change is intentional and verified against the current Supabase project.

## Generated Files

- Do not manually edit generated files unless the project workflow specifically requires it.
- Verify generated files after route or configuration changes.

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.