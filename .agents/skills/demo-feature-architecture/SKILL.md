---
name: demo-feature-architecture
description: Place or review Vue pages, feature components, composables, and local types in review-bridge-demo. Use when introducing a feature or deciding whether code belongs in the shared layer.
---

# Feature architecture

Organize by feature under `src/views/`. Keep the route view, feature-only components, composables, and types close to their consumers. Start flat. Add `pages/`, `components/`, `composables/`, or a local type file when they make that feature easier to navigate.

- Let a view compose components and own the feature's lifetime. Give each child a named responsibility and keep rendering, state transitions, and resource ownership easy to locate.
- Keep a type next to its only consumer. Share it within the feature when it has multiple local consumers. Promote UI or logic to `src/components/` or `src/composables/` when multiple features can use the same behavior through a clear interface.
- When two features need the same logic, move the common behavior to an appropriate shared module. Keep imports of feature internals within the feature.
- Keep the Starship Odyssey scenes together. Arrival, engineering, and warp are states of one scroll experience and share its render resources.

When reviewing, trace the route entry through its view, state owner, and component consumers. Check that a second state source or a second scene owner has not appeared during the split.
