# Kindling

**The small stuff that starts the fire.** A design-system kickoff kit owned by designers and built with AI agents.

> 25 components, the tokens, the motion presets and Kindling Studio are built. [See them in Storybook](https://alfremiranda.github.io/kindling/) or try [Studio](https://alfremiranda.github.io/kindling/studio/).

Kindling is a GitHub template. Use it, open your copy with an agent that reads `AGENTS.md` (Claude Code is the reference), run the `kickoff` interview, and get a named design system: tokens synced from Figma, Web Components + React wrappers, Storybook, acceptance criteria, accessibility QA, motion, light/dark modes, desktop/tablet/mobile — plus **Lumen**, a small fictional product that proves it all works.

## Five-minute start

```sh
bun install
bun run tokens:validate      # 04 §5 checks against packages/tokens/source (synced from Figma)
bun run tokens:build         # → packages/tokens/dist: tokens.css · theme.css · tokens.ts · typography.css · effects.css · motion.css
bun run storybook            # Foundations stories; toolbar switches Mode · Device · Motion
```

- Agents start at [`AGENTS.md`](AGENTS.md)
- Humans start at [`kickoff/00-KICKOFF-PLAN.md`](kickoff/00-KICKOFF-PLAN.md)
- The Figma file is described in [`figma/file-structure.md`](figma/file-structure.md)

## Layout

`packages/tokens` (DTCG source + Style Dictionary build) · `packages/core` (Lit) · `packages/react` (wrappers) · `packages/motion` · `packages/theme` (theme engine) · `packages/docs-kit` (docs pages) · `apps/storybook` · `apps/studio` · `examples/lumen` · `.claude/skills/*` (readable as plain Markdown by any agent; `figma-specsheet` is vendored) · `kickoff/` (the rules).

MIT © Alfredo Miranda
