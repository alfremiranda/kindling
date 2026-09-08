# Changesets

Every change to `@<prefix>/tokens`, `@<prefix>/core`, `@<prefix>/react` or `@<prefix>/motion` ships with a changeset (03 §5).
Run `bun run changeset`, pick the package and bump (`patch` fixes · `minor` additions · `major` breaking, with the R22 diff+confirmation first), and write one sentence in the designer's vocabulary: *"Button: added `outline` variant."*
