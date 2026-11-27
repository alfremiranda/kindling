---
name: read-figma-component
description: Reads a component's handoff frame (08 · Spec) and canvas into spec JSON with token validation and a story plan. Always before build-figma-component; refuses sets without a handoff frame (R13a).
---

# Skill: read-figma-component

> **Status: stub (Phase 2).** The contract for this skill lives in the kickoff docs — follow them literally; this file becomes the executable procedure in the phase noted below. Any agent that cannot run skills follows the same steps by hand.

**Read first:** kickoff/06-component-spec-template.md · kickoff/schemas/component-spec.schema.json · 04 §2.2 · 03 §3 (story order) · the vendored figma-specsheet references/spec-block.md

**Trigger:** `Read figma component <Name>`

**Two steps that are not optional** (04 §2.2 step 6, W14). Both keep the Code Connect drift test honest, and neither can be left to memory:

1. Write `figma.readAt` (an ISO date-time, the moment of this read) into the spec.
2. Re-record the component's property definitions into `figma/code-connect/figma-properties.json` with the snippet in `figma/code-connect/README.md`, and update `recordedAt`. The drift test fails when `recordedAt` is earlier than a spec's `readAt`, so skipping this shows up as a red `@kindling-ds/figma` job.

**Filled in:** Phase 4
