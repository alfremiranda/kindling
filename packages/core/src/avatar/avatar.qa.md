---
{
  "component": "avatar",
  "specVersion": "0.2.0",
  "run": "2026-11-09T22:55:00Z",
  "trigger": "build",
  "verdict": "fail",
  "automated": {
    "tests": "22/22",
    "axe": 0,
    "contrast": "pass",
    "tokens": "pass",
    "modes": "pass",
    "devices": "pass",
    "reducedMotion": "pass",
    "codeConnect": "pass"
  },
  "manual": [
    "screen-reader",
    "visual-matrix",
    "zoom-review"
  ],
  "aiLook": {
    "hits": 0,
    "verdict": "pass",
    "codes": []
  },
  "dod": [
    "C8",
    "C10",
    "C12",
    "C13",
    "C14",
    "C16",
    "C20",
    "C22",
    "C23",
    "C24",
    "C27",
    "C28",
    "C31"
  ],
  "artifacts": [
    "packages/core/src/avatar/artifacts/ax-tree-all-stories.txt",
    "packages/core/src/avatar/artifacts/qa-dot-ltr.png",
    "packages/core/src/avatar/artifacts/qa-dot-rtl.png",
    "packages/core/src/avatar/artifacts/qa-forced-colors.png",
    "packages/core/src/avatar/artifacts/qa-group-dark-ltr.png",
    "packages/core/src/avatar/artifacts/qa-group-dark-rtl.png",
    "packages/core/src/avatar/artifacts/qa-group-light-ltr.png",
    "packages/core/src/avatar/artifacts/qa-group-light-rtl.png",
    "packages/core/src/avatar/artifacts/qa-group-max0.png",
    "packages/core/src/avatar/artifacts/qa-group-nonavatar-child.png",
    "packages/core/src/avatar/artifacts/qa-group-on-raised-and-muted-dark.png",
    "packages/core/src/avatar/artifacts/qa-group-status-lg-light.png",
    "packages/core/src/avatar/artifacts/qa-group-tile-large-counts.png",
    "packages/core/src/avatar/artifacts/qa-group-tile-plus12-clipped-plus.png",
    "packages/core/src/avatar/artifacts/qa-group-zindex-over-sticky-header.png",
    "packages/core/src/avatar/artifacts/qa-link-focus-avatar-status.png",
    "packages/core/src/avatar/artifacts/qa-link-overflow-hidden-clips-dot.png",
    "packages/core/src/avatar/artifacts/qa-overview-zoom200.png",
    "packages/core/src/avatar/artifacts/qa-overview-zoom400.png",
    "packages/core/src/avatar/artifacts/qa-print-dark-theme.png",
    "packages/core/src/avatar/artifacts/qa-print-no-background-graphics.png",
    "packages/core/src/avatar/artifacts/qa-scripts",
    "packages/core/src/avatar/artifacts/qa-selected.png",
    "packages/core/src/avatar/artifacts/qa-status-dark.png",
    "packages/core/src/avatar/artifacts/qa-status-light.png",
    "packages/core/src/avatar/artifacts/qa-textzoom-rootfont100.png",
    "packages/core/src/avatar/artifacts/qa-textzoom-rootfont200.png",
    "packages/core/src/avatar/artifacts/qa-textzoom-rootfont400.png",
    "packages/core/src/avatar/artifacts/qa-textzoom-textspacing-rootfont200.png",
    "packages/core/src/avatar/artifacts/qa-textzoom-textspacing.png",
    "packages/core/src/avatar/artifacts/qa-transparent-png.png",
    "packages/core/src/avatar/artifacts/run1-avatar-battery.txt",
    "packages/core/src/avatar/artifacts/run1-q1-derived.txt",
    "packages/core/src/avatar/artifacts/run1-q2-a11y-group.txt",
    "packages/core/src/avatar/artifacts/run1-q3-visual.txt",
    "packages/core/src/avatar/artifacts/run1-q4-stories.txt",
    "packages/core/src/avatar/artifacts/run1-q5-undefined.txt",
    "packages/core/src/avatar/artifacts/run1-q6-misc.txt",
    "packages/core/src/avatar/artifacts/run1-q6b-zindex.txt",
    "packages/core/src/avatar/artifacts/run1-q7-motion.txt",
    "packages/core/src/avatar/artifacts/run1-q8-tile.txt",
    "packages/core/src/avatar/artifacts/run1-q8b-tile12.txt",
    "packages/core/src/avatar/artifacts/run1-react19.txt",
    "packages/core/src/avatar/artifacts/run1-story-runtime.txt",
    "packages/core/src/avatar/artifacts/run1-visual.txt",
    "packages/core/src/avatar/artifacts/visual-overview-dark-desktop.png",
    "packages/core/src/avatar/artifacts/visual-overview-dark-mobile.png",
    "packages/core/src/avatar/artifacts/visual-overview-dark-tablet.png",
    "packages/core/src/avatar/artifacts/visual-overview-light-desktop.png",
    "packages/core/src/avatar/artifacts/visual-overview-light-mobile.png",
    "packages/core/src/avatar/artifacts/visual-overview-light-tablet.png",
    "packages/core/src/avatar/artifacts/visual-overview-reduced-motion.png",
    "packages/core/src/avatar/artifacts/visual-playground-320.png",
    "packages/core/src/avatar/artifacts/visual-playground-zoom200.png",
    "packages/core/src/avatar/artifacts/visual-summary.json",
    "packages/core/src/avatar/artifacts/qa-scripts/README.txt"
  ],
  "findings": [
    {
      "id": "avatar-qa-1",
      "type": "bug",
      "severity": "major",
      "category": "a11y",
      "source": "AC avatar-bld-4 (no name shows the icon), avatar-a11y-1 (\"Avatar\" when nothing); SC 4.1.2 Name, Role, Value",
      "link": "https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html",
      "where": {
        "story": "Playground",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar.ts:150"
      },
      "observed": "Setting `name` or `initials` to undefined or null throws inside the update: \"Cannot read properties of undefined (reading 'trim')\" (ds-avatar.ts: `accessibleName` uses `this.name.trim()`, `shownInitials` uses `this.initials.trim()`; a number throws \"r.trim is not a function\"). The element is left with an empty shadow root, no role and no name. With the real React 19 bundle (development and production), `<Avatar name={user?.name} />` for a user without a name gives pageerror \"Cannot read properties of undefined (reading 'trim')\", the avatar renders nothing and has role null / label null (artifacts/run1-react19.txt UNDEF, run1-q5-undefined.txt). `name={null}` the same. The wrapper's types allow undefined.",
      "expected": "A missing name is the documented way to get the user icon and the name \"Avatar\" (AC avatar-bld-4, avatar-a11y-1: 'with nothing'). `name={user?.name}` is the normal React way to say it; it must not throw or blank the avatar.",
      "repro": "node artifacts/qa-scripts/q5-undefined.mjs, or in a React page render <Avatar name={undefined} /> / <Avatar initials={undefined} />.",
      "fix": "Normalise in the accessors (`(this.name ?? '').toString().trim()`, same for initials) or give the properties a converter that maps undefined / null to ''. Add undefined and null cases for name and initials (and status, size, shape) to avatar.test.ts and the battery, plus a React test.",
      "ac": [
        "avatar-bld-4",
        "avatar-a11y-1"
      ],
      "proposedAc": "avatar-bld-7: given `name`, `initials`, `src`, `status`, `size` or `shape` set to undefined or null, when the avatar renders, then it behaves as if the attribute were absent (the defaults), no error is thrown and the accessible name is still computed."
    },
    {
      "id": "avatar-qa-2",
      "type": "bug",
      "severity": "major",
      "category": "a11y",
      "source": "AC avatar-bld-6 (`none` draws nothing), avatar-a11y-1 (the status is in the name); SC 1.4.1 Use of Color, SC 4.1.2",
      "link": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
      "where": {
        "story": "Status",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar.ts:229"
      },
      "observed": "`status` is not validated. `status` undefined or null (React `<Avatar status={undefined}>`, a user with no presence yet) draws the dot in the default colour, `avatar/status/online` green, because render only tests `this.status !== 'none'`, while the accessible name has no status word: React run: `[\"st\",\"undefined\",\"md\",\"Status Undef\",true]` = dot drawn, label \"Status Undef\". An unknown value (status=\"bogus\", or 42) draws the same green dot and puts the raw string in the name: \"Bogus status, bogus\" (run1-q2-a11y-group.txt TREE), \"Ana Souza, 42\". So the picture says online while assistive technology hears nothing, or hears a word that is not a status.",
      "expected": "A dot only for online, away, busy or offline, with the same word in the name; anything else behaves as `none` (AC avatar-bld-6) so the dot is never a colour with no matching name (AC avatar-a11y-1, SC 1.4.1).",
      "repro": "node artifacts/qa-scripts/react.mjs (UNDEF-status/size), q5-undefined.mjs, or <ds-avatar status=\"bogus\" name=\"Ana\"> in any story.",
      "fix": "Compute a normalised status once (`['online','away','busy','offline'].includes(s) ? s : 'none'`) and use it for the dot, the colour and the name. Add the undefined / null / unknown cases to the tests.",
      "ac": [
        "avatar-bld-6",
        "avatar-a11y-1"
      ],
      "proposedAc": "avatar-bld-8: given `status` undefined, null or not one of online, away, busy, offline, when it renders, then no dot is drawn and the name has no status word."
    },
    {
      "id": "avatar-qa-3",
      "type": "bug",
      "severity": "major",
      "category": "responsive",
      "source": "SC 1.4.4 Resize Text; 08 §2 (200 % text: nothing clipped); AC avatar-rsp-1",
      "link": "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html",
      "where": {
        "story": "Playground",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar.ts:96"
      },
      "observed": "The box is px (24 to 48) and the initials are rem, so a text-only size increase clips them. Root font 200 %: derived two-letter initials are cut at sm (scrollWidth 39 in a 32 box), md (46 in 40) and lg (60 in 48); with the xs override \"MW\" 46 in 24; at 400 % even the single xs letter (48 in 24) and every size. `.initials` is `overflow: hidden`, so the letters are cut in half (artifacts/qa-textzoom-rootfont200.png: \"WZ\" with the Z sliced, \"WV\", \"MV\"). At 100 % the derived initials fit at every size (xs 12 in 24, sm 20 in 32, md 23 in 40, lg 30 in 48); text spacing (1.4.12) is fine for derived initials; browser page zoom (viewport 640 at 2x, 320 at 4x) is fine (qa-overview-zoom200.png, -zoom400.png, no horizontal scroll). The icon and the dot do not scale, only the text does. The accessible name still carries the name, so this is a loss for sighted low-vision users who raise the default font size.",
      "expected": "At 200 % text size nothing is clipped (08 §2, SC 1.4.4). The initials are a visible cue for the person; half a letter is worse than none.",
      "repro": "node artifacts/qa-scripts/q3-visual.mjs (ZOOM rootfont200 / rootfont400), or Chrome Settings > Appearance > Font size 'Very large' / `html{font-size:200%}` on the Sizes story.",
      "fix": "Designer decision (the boxes are token sizes): either cap the initials so they scale with the box (font-size in `em` of the box, or `min(rem size, 0.5 * box)`), or let the box grow with the text (`min-inline-size` = the token, `padding-inline`, circle becomes a pill at large text), or fall back to the icon when the text no longer fits. Add a root-font 200 % case to the battery.",
      "ac": [
        "avatar-bld-3",
        "avatar-rsp-1"
      ],
      "proposedAc": "avatar-rsp-2: given an avatar of each size with two-letter initials and the root font at 200 %, when it is rendered, then the initials are fully visible (no scrollWidth > clientWidth)."
    },
    {
      "id": "avatar-qa-4",
      "type": "bug",
      "severity": "minor",
      "category": "a11y",
      "source": "AC avatar-cmp-2 (a group as a list); SC 1.3.1 Info and Relationships, SC 4.1.2",
      "link": "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html",
      "where": {
        "story": "Group",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar.ts:178; ds-avatar-group.ts:152"
      },
      "observed": "The `grouped` attribute is not observed by the avatar, and the role is only recomputed in `updated()`. (a) An avatar that is already rendered and is then moved into a group (same size as the group's) stays `img`: after the move `internals.role` is \"img\" while `grouped` is set (run1-q2-a11y-group.txt MOVED). A fresh avatar appended later gets `listitem` only because the group's MutationObserver happens to run before the avatar's first update. (b) An avatar taken out of its group keeps everything the group wrote: role \"listitem\" (a list item outside a list), `grouped`, the ring (box-shadow 2px), `position: relative; z-index: 1`, and `hidden` if it was folded into the +N tile (REMOVED). Plain DOM or any non-React move; React re-creates the node, so the React run was clean.",
      "expected": "In a group the avatar is a listitem; out of it, an img again, with no group styling left (AC avatar-cmp-2; the group's side effects are the group's to undo).",
      "repro": "node artifacts/qa-scripts/q2-a11y-group.mjs (MOVED in, REMOVED from group).",
      "fix": "Make `grouped` a reflected property so the avatar re-renders its role when it changes, and in the group's disconnect / slotchange clean up avatars that are no longer children (remove `grouped`, `hidden`, the inline `position` and `z-index`).",
      "ac": [
        "avatar-cmp-2"
      ]
    },
    {
      "id": "avatar-qa-5",
      "type": "bug",
      "severity": "minor",
      "category": "ac",
      "source": "AC avatar-cmp-1 (the group sets `size` and nothing else); 06 spec behavior[4]",
      "where": {
        "story": "Group",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar-group.ts:129"
      },
      "observed": "`sync()` writes on every child: `avatar.hidden = i >= shown` (so a `hidden` the consumer set is turned off: `<ds-avatar hidden>` in a group of three is shown, CONSUMER-HIDDEN `[\"B Two\",false,\"flex\"]`), and `style.position = 'relative'`, `style.zIndex = <n>` inline (a consumer's `style=\"position:sticky;top:0;z-index:99\"` becomes `position: relative; top: 0px; z-index: 2;`, CONSUMER-STYLE). `hiddenCount` also counts consumer-hidden avatars. Separately, the z-index is not contained: the group host has no stacking context, so a group of N avatars puts avatars at z-index N down to 1 into the page's stacking context. A group of 8 scrolled under a `position: sticky; z-index: 5` header paints over it (elementFromPoint returns ds-avatar; artifacts/qa-group-zindex-over-sticky-header.png, run1-q6b-zindex.txt: header z-index 2 and 5 lose, 10 wins).",
      "expected": "The behaviour spec says the first is on top (z-index descending), not that the group takes over the children's `hidden`, `position` and inline z-index, nor that a group can reach above page layers. Inline styles from a parent on slotted children are acceptable only if they cannot leak or clobber.",
      "repro": "node artifacts/qa-scripts/q6b-z.mjs; node artifacts/qa-scripts/q2-a11y-group.mjs (CONSUMER-HIDDEN, CONSUMER-STYLE).",
      "fix": "Put `isolation: isolate` on `:host` so the z-index values stay inside the group. Order the stack without inline styles where possible (`::slotted(ds-avatar:nth-child(n))` cannot count, so keep a custom property `--_z` on the child instead of `style.zIndex`, and read it from `::slotted(ds-avatar) { position: relative; z-index: var(--_z) }`). Do not touch `hidden`; hide the folded ones with a `data-` or internal attribute the stylesheet reads, and skip consumer-hidden avatars when counting.",
      "ac": [
        "avatar-cmp-1"
      ]
    },
    {
      "id": "avatar-qa-6",
      "type": "bug",
      "severity": "minor",
      "category": "visual",
      "source": "AC avatar-cmp-1 (a +N tile after the avatars); SC 1.4.4 Resize Text (content cut)",
      "link": "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html",
      "where": {
        "story": "Group",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar-group.ts:77"
      },
      "observed": "The tile is a fixed circle with the count centred, and the avatar before it overlaps its start edge (overlap 4, 6, 8, 10 plus a 2 px ring) while the tile has no z-index. Any count of 10 or more loses the start of the text: \"+12\" starts 4.2 px under the previous avatar at xs (the plus is cut, artifacts/qa-group-tile-plus12-clipped-plus.png), 2.2 at sm, 1.9 at md, 3.5 at lg; \"+99\" and \"+100\" look like \"-99\" / \"·100\" at md and lg (qa-group-tile-large-counts.png). The text is also wider than the circle: \"+99\" at xs, \"+999\" at sm and lg, \"+1234\" at md spill past the circle (run1-q8-tile.txt). \"+1\" to \"+9\" are fine. The name \"12 more\" is right; this is the visible label.",
      "expected": "The visible \"+N\" is fully readable for the counts a group really has (tens of extra people).",
      "repro": "node artifacts/qa-scripts/q8b-tile12.mjs; Group story with max=1 and 13 avatars.",
      "fix": "Centre the text in the visible part of the tile (`padding-inline-start: var(--_overlap)` plus the ring), and let the tile grow for long counts (`min-inline-size`, `padding-inline`) or cap the text at \"99+\"; give the tile `z-index: 0` under the avatars deliberately.",
      "ac": [
        "avatar-cmp-1"
      ],
      "proposedAc": "avatar-cmp-4: given a group with 12, 99 and 100 avatars folded, when it is rendered at each size, then the whole \"+N\" is inside the visible part of the tile."
    },
    {
      "id": "avatar-qa-7",
      "type": "bug",
      "severity": "minor",
      "category": "a11y",
      "source": "SC 1.3.1 Info and Relationships; 08 §2; docs (avatar.mdx \"Avatar group\"); AC avatar-cmp-2",
      "link": "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html",
      "where": {
        "story": "Group",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar-group.ts:117"
      },
      "observed": "Only direct `<ds-avatar>` children count (`this.children` filtered by instanceof). The natural way to make avatars in a group clickable, `<a href><ds-avatar></ds-avatar></a>`, is silently not a group: `avatars` is 0, no overlap, no +N tile, no `max`, the avatars stay `img` (not `listitem`) inside the group's `role=list`, i.e. a list whose children are not list items (WRAPPED: roles [\"img\",\"img\"], tile null; same with React, run1-react19.txt WRAP). A non-avatar first child (a span) makes the next avatar take the negative margin and overlap the span's text (artifacts/qa-group-nonavatar-child.png). axe did not flag the wrapped case (0 violations), so nothing warns the consumer. The docs say to wrap an avatar in a link or a button when it does something, but not that a group cannot hold the wrapped ones.",
      "expected": "Either a clickable avatar inside a group works, or the docs and the component say clearly that children must be bare `ds-avatar` elements.",
      "repro": "node artifacts/qa-scripts/q2-a11y-group.mjs (WRAPPED, NONAVATAR); react.mjs (WRAP).",
      "fix": "Designer/Cowork decision. Cheapest: document it, and warn in development when the group has children that are not `ds-avatar`. Better: count `a, button, ds-avatar` children (apply the margin and the listitem role to the wrapper), or give `ds-avatar` an `href`-less `interactive` slot.",
      "ac": [
        "avatar-cmp-2"
      ]
    },
    {
      "id": "avatar-qa-8",
      "type": "bug",
      "severity": "minor",
      "category": "ac",
      "source": "AC avatar-cmp-1; spec props[max] (default 4)",
      "where": {
        "story": "Group",
        "mode": "light",
        "device": "desktop",
        "file": "packages/core/src/avatar/ds-avatar-group.ts:92"
      },
      "observed": "`max` of 0, negative or `\"\"` (Lit's Number converter turns an empty attribute into 0) shows no avatar and a lone \"+5\" tile that carries the negative overlap margin, so it sticks 8 px out of the group's own box (tile left 48, group left 56; artifacts/qa-group-max0.png, run1-q2-a11y-group.txt MAX \"0\" / \"-1\" / \"\"). The rule `.overflow:first-child { margin-inline-start: 0 }` never matches, because the slot is the first child in the shadow tree. `max=\"NaN\"`, `\"abc\"`, `Infinity` fall back to 4, 0.5 and 2.7 floor (fine). `max=\"\"` hiding everyone is surprising.",
      "expected": "A defined result for max below 1 (a tile that sits inside its box, or max clamped to at least 1) and no dead CSS.",
      "repro": "<ds-avatar-group max=\"0\"> (or max=\"\") with three avatars.",
      "fix": "Clamp to a minimum (1) or reset the tile's margin when no avatar is shown (`:host(:not(:has(::slotted(*)))` is not possible: toggle a class in render when `shown === 0`); treat an empty attribute as the default.",
      "ac": [
        "avatar-cmp-1"
      ]
    },
    {
      "id": "avatar-qa-9",
      "type": "improvement",
      "category": "a11y",
      "source": "SC 1.4.1 Use of Color (sighted users); AC avatar-a11y-1; open designer question",
      "link": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
      "where": {
        "story": "Status",
        "mode": "light",
        "device": "desktop"
      },
      "observed": "The four statuses differ only by dot colour (same size, same shape, same place): online green, away amber, busy red, offline grey. The word is in the accessible name only, so a colour-blind sighted user cannot tell busy from online (artifacts/qa-status-light.png, -dark.png). In forced colours all four are the same CanvasText dot (qa-forced-colors.png, run1-q3-visual.txt FC). A `decorative` avatar with a status keeps the dot but hides the name, so the status is then only a colour to everyone (the name next to it does not carry it). No `title` on the host.",
      "expected": "A second cue for the status that sighted users can see (shape or mark per status, or a visible label / tooltip), and decorative + status either allowed with the status still in the name or flagged. Contrast itself is fine: every dot is at least 6.1:1 against the page and 5.0:1 against the avatar in light, 10.2:1 and 6.0:1 in dark.",
      "fix": "Designer decision on the dot design (Figma 396:8223): e.g. offline as an open ring, busy with a bar, away with a clock cut, or a native `title` with the status; and make `decorative` keep the status in a visually hidden name when `status` is set."
    },
    {
      "id": "avatar-qa-10",
      "type": "improvement",
      "category": "ux",
      "source": "judgement",
      "observed": "A cached image still shows the initials for one frame: a 1x1 image already in the cache, avatar appended, frame 0 `type: initials` with `img.complete` true, frame 1 `image` (run1-q1-derived.txt FLASH). A page with a list of avatars flickers initials then pictures on every navigation. The `load` listener runs after the first paint because `loaded` starts false.",
      "expected": "No frame of initials when the image is already complete.",
      "fix": "After the first render check `img.complete && img.naturalWidth > 0` (in `updated` or `firstUpdated`) and set `loaded` without waiting for the event."
    },
    {
      "id": "avatar-qa-11",
      "type": "improvement",
      "category": "content",
      "source": "judgement",
      "observed": "`deriveInitials` takes the first UTF-16 code point of the first and last word, not the first grapheme, and `toLocaleUpperCase` can lengthen it. \"ßtrasse Müller\" gives \"SSM\" (three letters, the xs one letter is \"SS\"); \"👨‍👩‍👧 Family\" gives \"👨F\" (the family emoji is cut to one person), \"🇧🇷 Brasil\" gives a half flag; a decomposed \"José Álvarez\" drops the accent (\"JA\"); \"(Acme) Team\" gives \"(T\" and \"@alfredo\" gives \"@\"; a one-word CJK name \"山田太郎\" gives \"山\". Surrogate pairs (𝒜), leading spaces and mixed whitespace work (run1-q1-derived.txt INIT). `initials` has no length limit: \"ABCDEFG\" is clipped by overflow hidden.",
      "expected": "Initials that are whole letters, at most two, skipping punctuation.",
      "fix": "Use `Intl.Segmenter('grapheme')` for the first segment, take the first letter/number segment of each word (skip leading punctuation), and cap the result at two segments (one at xs). Optionally cap `initials` the same way."
    },
    {
      "id": "avatar-qa-12",
      "type": "improvement",
      "category": "visual",
      "source": "SC 1.4.11 Non-text Contrast; judgement",
      "where": {
        "story": "Overview",
        "mode": "forced-colors",
        "device": "desktop"
      },
      "observed": "Forced colours: the root gets a CanvasText border and `.root::after` draws the 1 px hairline as well, so the outline is 2 px thick, double on squares (artifacts/qa-forced-colors.png). The group ring is a box-shadow, which forced colours remove, so the overlap is separated only by the outlines. Print without background graphics: the status dot is a background, so it disappears and only its ring remains (artifacts/qa-print-no-background-graphics.png); in a dark-theme page the near-white initials print white on white (global to the theme, not only the avatar).",
      "expected": "One crisp outline in forced colours, and the dot still printed.",
      "fix": "In the forced-colors block set `.root::after { border-color: transparent }` (or drop the extra border), and add `print-color-adjust: exact` to `.status`."
    },
    {
      "id": "avatar-qa-13",
      "type": "improvement",
      "category": "ux",
      "source": "judgement",
      "where": {
        "story": "Group",
        "mode": "dark",
        "device": "desktop"
      },
      "observed": "The group ring is `avatar/group/ring`, the page colour. On a raised or muted surface (Card, Dialog) the rings read as a dark gap that does not match the surface (artifacts/qa-group-on-raised-and-muted-dark.png). The component allows overriding the token on the group, but nothing says so. Also: the avatars lose their `img` role in a group (open designer question, needsHumanReview); the tree is a list of named list items (run1-q4 ax-tree-all-stories.txt) but I could not check what VoiceOver says for a list item with a name and no text content.",
      "expected": "The ring matches the surface the group sits on, and the docs say how to set it.",
      "fix": "Document `--ds-avatar-group-ring` (or a `ring` custom property) for non-page surfaces; get the VoiceOver reading of a list item whose only content is its aria-label from the designer's Guidepup run before ruling on the role question."
    },
    {
      "id": "avatar-qa-14",
      "type": "improvement",
      "category": "drift",
      "source": "06 spec (the spec is a parse of the 08 · Spec block); AC source fields",
      "where": {
        "file": "packages/core/src/avatar/avatar.spec.json"
      },
      "observed": "avatar.spec.json against the Figma block copy (blocks/avatar.yaml): `stateModel.variant` is {name: state, values: [default]} and `precedence` is [], where the block has the derived `type` (image, initials, icon) and two precedence rules; AC avatar-bld-4 cites `stateModel.precedence`, which is empty. `a11y.contrast` (initials 4.5:1, dot 3:1) is in the block and not in the spec, and AC avatar-a11y-4 cites `a11y.contrast`. The group's props (size, max), roles and overlap are in the block under `group` but not in the spec at all (the schema has no `group`), although the flag `group-in-this-spec` says they are documented \"under `group`\". Part roles (img) are dropped too. figma.readAt (2026-11-09T22:07:08Z) is not older than the recording in figma-properties.json (2026-11-09, date only), so no timestamp drift; the Figma connection was not available to re-read the block.",
      "expected": "AC sources point at fields that exist; the group's API is in the spec.",
      "fix": "Record the derived type as a note and the precedence in the spec (or point the AC at `behavior[0]`), keep contrast in `a11y.states` or `content`, and fix the flag text; ask for a `group` section in the spec schema if the group should be machine-readable.",
      "drift": {
        "kind": "spec",
        "figma": "block: stateModel.variant type, precedence x2, a11y.contrast, group{props,roles,overlap,ring}",
        "code": "spec: variant state/default, precedence [], no contrast, no group",
        "proposed": "carry them as notes/behavior, fix AC sources, fix the group-in-this-spec flag",
        "breaking": false
      }
    },
    {
      "id": "avatar-qa-15",
      "type": "improvement",
      "category": "drift",
      "source": "C13 Code Connect; 06 spec props[initials]",
      "where": {
        "file": "figma/code-connect/avatar.figma.ts"
      },
      "observed": "The Code Connect template writes `initials=\"${Initials}\"` and a fixed `name=\"Alfredo Miranda\"`. Figma's default Initials is \"AM\", so an XS instance produces `<Avatar name=\"Alfredo Miranda\" initials=\"AM\" size=\"xs\" />`, which draws two letters at xs, against the ruled one letter at xs (the override defeats the derived rule). Status always becomes \"online\". Tier 1 passes (figma tests 88/88); Type is correctly unmapped (derived).",
      "expected": "The snippet shows the derived behaviour: name only, `initials` only when the design really overrides it.",
      "fix": "Drop `initials` from the snippet unless it differs from the first letters of the name (or write the one letter at XS); keep the name placeholder.",
      "drift": {
        "kind": "mapping",
        "figma": "XS instance, Initials \"AM\"",
        "code": "initials=\"AM\" size=\"xs\" (two letters)",
        "proposed": "omit initials, or one letter at xs",
        "breaking": false
      }
    }
  ]
}
---

## Avatar QA run 1 (build)

Commit `a8c19af` (Avatar and AvatarGroup) plus the later fix `d9f08d4` (Avatar story without a 404), nothing pushed. Storybook was not rebuilt: the existing `storybook-static` was served on port 6115. No VoiceOver, no live site. Component code was not edited. This run used no VoiceOver, so nothing was spoken aloud and the screen was not taken.

**Verdict: fail.** Three majors (avatar-qa-1 `name`/`initials` undefined or null throws and blanks the avatar, which is what React gives for a missing name; avatar-qa-2 an undefined or unknown `status` draws an online dot that the name does not mention; avatar-qa-3 initials are clipped at 200 % text size), five minors, six improvements.

### Layers

| Layer | Result |
|---|---|
| 1 Static | pass. `tsc` typecheck and build of core and react green. Tests: `vitest run src/avatar` 22/22 (the root `bun run test` was not run, by instruction). `validate.mjs avatar`: spec, ac and mini log ok. Code Connect `figma` vitest 88/88. Spec vs Figma: see avatar-qa-14 (field drift, no timestamp drift; Figma was not re-read). |
| 2 AX tree and behaviour | pass for what the shipped battery covers (`verify-avatar-browser.mjs` 39/39, `verify-story-runtime.mjs` 232 entries, 0 failures); fail for what it does not (qa-1, 2, 4, 5, 7, 8). Full tree from the root for all 8 stories: `artifacts/ax-tree-all-stories.txt`: one `image` per avatar, `list` > `listitem` in a group, "2 more" tile, none focusable. axe scoped to the story root: 0 violations in all stories, both modes (the unscoped run only reports Storybook's page-level landmark / heading / region rules). Tab: no avatar is ever a stop (all 8 stories). Avatar in a link or a button: name from content works ("Alfredo Miranda, online", the group inside a button reads "Ana Souza Rui Costa"); next to a visible name without `decorative` it is read twice ("Alfredo Miranda Alfredo Miranda"), which the docs cover. |
| 3 Visual, zoom, reflow | matrix captured (6 Overview images, 9/9 clear of overflow); looked at all: light and dark render the tokens, circle and square, dot on the bottom end, bottom start in RTL (qa-dot-rtl.png), group overlap and first-on-top in both directions and modes (run1-q4-stories.txt GROUPGEO). 320 px and browser zoom 200 / 400 %: no horizontal scroll. Text-only zoom fails (qa-3). Reduced motion: no transitions or animations at all. Contrast: initials 10.35:1 light, 8.57:1 dark; dots 6.1 to 7.2:1 light and 10.2 to 11.1:1 dark against the page. |
| 4 Screen reader (VoiceOver) | not run (the caller asked for it to be left out; there is also no `avatar.sr.json` scenario file). Listed under `manual`. |
| 5 Live site smoke | not run (nothing is pushed, so the deployed Storybook does not contain this commit). |

### What I attacked and what held

- Derived type: src loads, fails (404, invalid URL, `javascript:`, bad data), changes (to a failing, to a slow one: the old picture is gone and the initials show meanwhile), is cleared, empty name, no name with a failing src (icon): all as specified. Whitespace names, tabs, nbsp, one word, many words, surrogate pairs, non-Latin: work; the grapheme edge cases are avatar-qa-11.
- Lazy image: opacity 0 until `load`; it does not load inside `display:none`, a closed `<details>`, `content-visibility:hidden`, far off-screen, or on an avatar the group folded (`hidden`), and loads when shown or scrolled near; it does load under `visibility:hidden`, `opacity:0` or a zero-size clip. A transparent image shows `avatar/background` through it and the initials are gone (by code; the tiny test PNG was not transparent, artifacts/qa-transparent-png.png is not evidence). One-frame initials flash with a cached image: avatar-qa-10.
- Name: role `img` via ElementInternals; consumer `aria-label` / `aria-labelledby` on the host win over the internal name (the status is then lost, expected); markup in `name` is plain text (`<b>Bold</b>` is read literally, nothing injected); name and status change later and `decorative` toggled later are reflected in the tree; name empty with a status gives "busy"; whitespace-only name gives "Avatar".
- Group: list / listitem / "N more" in the tree, statuses kept ("Rui Costa, online"), `max` fractional floors, NaN / abc / Infinity fall back to 4; add, prepend, remove, reverse in plain DOM and in React 19 (development and production, StrictMode, conditional children, keyed reorder) keep the z-index order and the tile right. Ring and overlap per size are 2 px and 4, 6, 8, 10 in LTR and RTL.
- Dot: logical insets, bottom end in LTR and bottom start in RTL for circle and square at every size; its ring is 2 px at every size, so at xs the 6 px dot is 10 px with its ring (looks right in qa-dot-ltr.png). Dot hidden from AT, status in the name. Selection: initials and the tile have `user-select: none`, so copying the page does not pick them up. Hover: no cursor change. It never shrinks in a 200 px flex row (48 px stays 48).
- React 19 (real bundles): src, name, status, size, initials, decorative changes follow; no console errors; `AvatarGroup` max / size changes follow. The failures are the undefined props (qa-1, qa-2) and the wrapped children (qa-7).

### Needs a person

- Designer: the visual matrix (artifacts/visual-*.png and the qa-*.png close-ups); decisions on avatar-qa-3 (how initials should behave at large text), avatar-qa-7 (clickable avatars in a group), avatar-qa-9 (a visible second cue for status).
- A VoiceOver pass (Safari and Chrome): Playground, Status, Decorative, Group. Specifically what VoiceOver says for a group `listitem` that has only an aria-label and no text (the avatars lose the `img` role there, an open question in the spec).
