---
"@kindling-ds/core": patch
"@kindling-ds/react": patch
---

Tabs: a panel is a tab stop only when nothing in it can really take focus (and follows content changes); panels no tab claims lose their wiring and a re-valued selected tab keeps the selection; development warnings for nameless tabs, an unnamed tablist and a React `Tabs` with no `value`; the indicator follows a `dir` change; with every tab disabled the first tab is the tab stop; the reveal rounds outwards in right-to-left.
