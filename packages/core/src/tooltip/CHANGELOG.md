## 2026-11-26 · v0.1.0 · Tooltip: first build from the Figma 08 block (specVersion 0.3.0)

<!-- {"id": "tooltip-log-1", "date": "2026-11-26", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Relationship in three tiers: a native trigger gets aria-describedby, a ds-* trigger gets ariaDescribedByElements (ariaLabelledByElements for purpose=label) which every ds-* control forwards to its native element through one shared mixin, and aria-description mirrors the text where element reflection is missing (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "purpose = description | label is a code-only prop; label names an icon-only trigger (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** `ds-tooltip` (role tooltip, top layer, hover and focus timing, hoverable, Escape), the shared `ariaRefs` forwarding mixin on every `ds-*` control, the React wrapper, the Code Connect template and a browser battery.

**Why.** Batch C's last component; Cowork approved the three-tier proposal and a mixin on every control on 2026-11-10.

**Look at.** Placement, Near The Edge and Icon Button stories, then the Docs page for the three tiers.

**QA.** Not run yet.
