---
name: demo-engineering-practice
description: Apply the pstack-derived engineering and reporting practices from Chat Bridge to Review Bridge Demo. Use when planning or implementing a work order, debugging a repeated failure, reviewing evidence, or reporting results to the owner.
---

# Engineering practice

Adapted from Chat Bridge's pstack-derived working rules. Follow `AGENTS.md` and the approved Review Bridge work order for scope, roles, and authorization. The reviewer verifies evidence in a read-only role.

## Plan and model

- Read the affected code, its callers, existing project skills, and owner decisions. Start with the project's Vue, Vue Router, TanStack Store, and rendering APIs. Check current upstream documentation or a maintained example when the existing code leaves an implementation decision open. Carry material decisions and their evidence in the work order.
- Define the data shape, module interface, and state owner before writing cross-module logic. Express states and transitions in a type or table when that makes the allowed values easier to see. Make it easy to find who creates, reads, and changes each state.
- Check inputs at the boundary that reads them, including browser storage or files when used. Within that boundary, use the checked TypeScript shape. Keep one source of truth for each decision or derived value.
- Make the smallest change that satisfies the work order. Remove superseded paths after migrating their callers when the order allows it. Update affected types, tests, and examples alongside their callers. Give simultaneous edits separate areas of ownership.
- Keep disposable experiments in a temporary directory. Resolve questions from code, established practice, and the work order whenever possible. Bring an unresolved decision to the owner when it changes the agreed design or scope.

## Implement and diagnose

- Deliver in small units with observable outcomes. Verify each before building on it. For a repeatable setup or cleanup, check that a second call and a partial first call leave the feature in the expected state.
- After two failed attempts based on the same assumption, write down the assumption and test it directly. Follow the first incorrect value or state transition to its source. Preserve expected error and fallback behavior while fixing the cause.
- When the same correction recurs, use the strongest practical enforcement point. Start with module structure or a type, then consider a lint rule or hook, a behavior test, or written guidance. Check what the safeguard catches and report what still requires review. Changes to safeguards follow the project's existing authorization rules.

## Verify and report

- Exercise the feature through its normal entry point. Test behavior the user can observe, including failure or cleanup behavior that matters to the work order. Run `npm run verify` for delivery. For motion changes, collect the browser evidence in [demo-motion-performance](../demo-motion-performance/SKILL.md).
- For a measurement, record what was measured, the setup, the baseline when comparing, the number of runs, and relevant limits. Separate observed results, inferences, and unresolved questions.
- Lead with the result. Report completed work, failures, and skipped or unrun checks in plain language. Include paths, commands, and numbers when they help the owner verify a claim or act on it.
- Put any decision or action needed from the owner last. State the choice, a recommendation when supported, and the consequence and risk. Use short, concrete sentences with the actual names of files and commands.
