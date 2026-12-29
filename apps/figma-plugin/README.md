# Kindling Theme (Figma plugin)

Paste a theme code from Kindling Studio, preview what will change, apply it. Every component in your copy of the Kindling library restyles.

**What it changes:** the values of existing variables, nothing else. Primitives (colour ramps, radii, sizes, spacing, type sizes), the seven Semantic literals (two greys, two fonts, three shadows) and the Layout line heights. It never creates, renames or deletes a variable, so aliases, bindings and Code Connect keep working. In a themed file primitive names are step names, not values (`color/brand/600` stays `color/brand/600`).

**Safe by construction:** it refuses a file that is not a Kindling copy (missing variables, wrong types or modes) and names what is missing; writes all or nothing; is a single undo step; makes no network calls (`networkAccess: none`).

**Fonts:** weights are matched by number, not by style name. If a family lacks a weight the preview says so. Apply (not Preview) loads every font the file uses.

## Build and try it

```
bun run --filter @kindling-ds/figma-plugin build     # dist/code.js + dist/ui.html
bun run --filter @kindling-ds/figma-plugin test
```

In the Figma desktop app, open a duplicate of the Kindling library, then Plugins, Development, Import plugin from manifest, and choose `apps/figma-plugin/manifest.json`. The `id` in the manifest is a placeholder: Figma assigns the real one when the plugin is created from the desktop app (Plugins, Development, New plugin) or first published.

## Publishing (Alfredo only)

Needs two-step login on the Figma account and the desktop app. Listing: name, tagline, description, category, 128 px icon, 1920 x 1080 thumbnail, support contact. Review has no fixed timeline.

## Files

`src/apply.ts` the pure logic (plan, apply, fonts) · `src/code.ts` the Figma side · `src/ui.html` the panel · `src/apply.test.ts` tests against a fake Kindling file · `src/brand/` the bonfire mark (header mark and the burning bonfire `fire.html`, moved by CSS transform and opacity only so it keeps running while Figma is busy), inlined into the panel by the build.
