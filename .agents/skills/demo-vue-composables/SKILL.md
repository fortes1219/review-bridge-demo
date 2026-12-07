---
name: demo-vue-composables
description: Write or review Vue components, composables, and TanStack Store state in review-bridge-demo. Use for state ownership, derived values, watchers, composition, or lifecycle cleanup.
---

# Vue components and composables

Use `<script setup lang="ts">` and the Composition API. Follow the repository's formatting, use PascalCase for components, kebab-case for directories, camelCase for functions and variables, and uppercase for named constants. Use concrete types or generics at boundaries. Narrow `unknown` before use.

- Let the template express rendering and event bindings. Use typed props and events across direct component boundaries and `defineModel` for a real two-way input. When several descendants need the same feature state, create it once at the feature boundary and provide a typed context.
- Keep one owner per mutable value. Keep view-local state in its composable. Use TanStack Store for state shared across independent consumers, expose actions for transitions, and select only the slice each consumer uses. Derive values from that owner with `computed` or store selectors.
- Keep per-instance state inside the composable. Give longer implementations familiar sections such as `Models`, `Methods`, and `Lifecycle`, ordered from declaration to use. Keep the public return focused. Use early returns and a typed mapping when the outcomes naturally map to keys.
- Use `watch` for effects, with a narrow source and cleanup when the effect outlives the callback. Pair setup with teardown for listeners, observers, timers, subscriptions, and animation. Use `shallowRef` or plain instance-owned variables for large external objects that Vue does not need to traverse.

Read [demo-motion-performance](../demo-motion-performance/SKILL.md) when a composable owns animation, scroll, or WebGL resources.
