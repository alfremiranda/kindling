## 2026-11-09 · v0.1.0 · Link: inline and standalone, external, download

<!-- {"id":"link-log-1","date":"2026-11-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"403:8598","stories":["Playground","Inline","Standalone","External","With Icon","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"A native <a href> in the shadow root with delegatesFocus; with no href the element renders its text and is not a link. Inline inherits the font and is always underlined (1 px, 2 px on hover, 3 px off the text); standalone uses label/md or label/sm, is underlined on hover and keyboard focus only and is at least size/component/xs (24 px) tall"},{"kind":"rule","status":"unreviewed","summary":"external: target=_blank rel=noopener, the external-link icon (not underlined) and a hidden \" (opens in a new tab)\" in the name; the words are translatable with a new code-only external-label prop (as Alert has dismiss-label). download passes through"},{"kind":"rule","status":"unreviewed","summary":"Visited and active have no style of their own, but the author colour (link/foreground/default) overrides the browser's visited colour, so a visited link keeps one colour: asked of Cowork (needsHumanReview). A wrapped link gets one merged outline in Chromium rather than a ring per line"}],"open":["QA pending","whether visited needs its own token"]} -->

**What changed.** The Link component from the Figma set 403:8598 (block 0.2.0): `ds-link`, the React `Link`, stories, docs, 16 criteria, a Code Connect template and a browser battery.

**Why.** Batch D, third component.

**Look at.** The Inline story with the keyboard (a link that wraps), and the External story with a screen reader.

**QA.** Not run yet.
