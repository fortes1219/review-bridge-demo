---
name: demo-scss-tokens
description: Author or review Sass styles, semantic design tokens, responsive rules, and theme overrides in review-bridge-demo. Use for visual values, component styles, or theme styling changes.
---

# SCSS and design tokens

Give styles clear owners. Put resets, shared utility classes, and shared theme output behind a common entry. Put feature selectors beside their owner or in a clearly named feature partial. Use shallow, named selectors and explicit modifiers for state or variants. Keep common spacing and typography consistent through the shared scale.

Use three levels of values.

1. Base tokens for reusable palette, spacing, sizing, and typography scales.
2. Semantic tokens for roles such as surface, foreground, accent, or motion duration. Reference base tokens where the relation is intentional.
3. Component values for genuinely local design decisions. Reference semantic tokens where they already express the design intent. Keep any component-specific exception local and review it against the intended render.

Use `@use` for Sass module dependencies. Keep a variables or mixins module free of CSS output if it is loaded by multiple components. Emit global classes and resets from their entry once. Use CSS custom properties where variants must change after load or where a runtime value must cross into styles.

When changing a shared token, identify the consuming views and check the affected theme and viewport in the browser. When mapping supplied design tokens, confirm key coverage and reproducible output. Treat an audit of literal values as review input. The human design owner approves changes to a component-specific value when the mapping changes its appearance.
