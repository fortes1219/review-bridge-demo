# Review Bridge Demo

This Vue and TypeScript project is the Starship Odyssey demo. Use Vue Router for navigation and TanStack Store for shared client state. Keep the three scroll scenes under one feature and one Three.js canvas, renderer, scene, and render loop.

## Language

Use English for all demo work and artifacts, including user-facing copy, documentation, and Review Bridge work orders from the first draft through delivery. Write work order titles, scope, acceptance criteria, verification evidence, reviewer notes, and result files in English. Direct conversations with the project owner may use Chinese.

Set the Review Bridge project locale to `en` in `.review-bridge/bridge.json` and draft work orders from `.review-bridge/work-packages/TEMPLATE.md`.

## Writing rules

Open the skills relevant to the change before editing or reviewing. Examples use the demo's domain and can be applied directly in this repository.

| Change                                                   | Read                                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Feature layout, ownership, or shared code                | [demo-feature-architecture](.agents/skills/demo-feature-architecture/SKILL.md) |
| Vue components, composables, or shared client state      | [demo-vue-composables](.agents/skills/demo-vue-composables/SKILL.md)           |
| Router, layouts, or route-driven transitions             | [demo-router-layout](.agents/skills/demo-router-layout/SKILL.md)               |
| Sass, design tokens, or responsive styles                | [demo-scss-tokens](.agents/skills/demo-scss-tokens/SKILL.md)                   |
| Config-driven templates or visual variants               | [demo-template-rendering](.agents/skills/demo-template-rendering/SKILL.md)     |
| WebGL, scroll animation, heap, or transition performance | [demo-motion-performance](.agents/skills/demo-motion-performance/SKILL.md)     |
| Work order planning, debugging, review, or delivery      | [demo-engineering-practice](.agents/skills/demo-engineering-practice/SKILL.md) |

## Review Bridge and verification

- The demo implementation runs through Review Bridge after human approval of its authorization card. Apply these rules within the assigned work order. The reviewer remains read-only and checks the delivery evidence.
- Use `npm run verify` for delivery and keep its checks effective. If a work order replaces starter UI, update the affected tests to assert the replacement behavior while preserving meaningful coverage.
- Report failed or unrun checks and any unresolved concerns. A human owner approves the result. Git commits, pushes, merges, and releases require explicit authorization from that owner.
- For Codex, create commits only when the current user message explicitly asks for a commit and ends with the exact marker `(commit)`. Authorization applies to that turn. Keep the project hook and local sandbox in force, and keep other Git actions subject to their own authorization.
- Put only public-safe content in Git. Keep credentials, private paths and notes, and raw traces or profiling captures outside tracked files.
