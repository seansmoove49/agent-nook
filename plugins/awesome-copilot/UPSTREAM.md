# Upstream

Original source: https://github.com/github/awesome-copilot

Skills and the commits they were imported from:

- `git-commit`: `8ecd5b17f02fe5fbebf35eccd1867265eded811f`
  https://github.com/github/awesome-copilot/tree/8ecd5b17f02fe5fbebf35eccd1867265eded811f/skills/git-commit
- `gitmoji`: `ccf3a00b8ff9e1f885aa0b6d6599d04ec11d226b`
  https://github.com/github/awesome-copilot/tree/ccf3a00b8ff9e1f885aa0b6d6599d04ec11d226b/skills/gitmoji

No release tags were available at import. The LICENSE and the `git-commit`
skill are copied unchanged. The `gitmoji` SKILL.md is changed to follow the
commit style of Sebastián Ramírez (tiangolo) in FastAPI, Typer and SQLModel: a
capital first word, no scope, Unicode emoji only, backticks around code names,
and his emoji choices for CI, ignore files, assets, people and releases. It also adds
rules for apps and packages, settings, new features and deletions. Its
`references/gitmoji-reference.md` is copied unchanged. Agent Nook adds plugin manifests and Codex skill display metadata.
This is unofficial packaging, not endorsed by GitHub.
The skill's allowed-tools field is preserved upstream
metadata; its permission behavior depends on the host.

This is a pinned copy, not an automatically synchronized dependency.

## Logo assets

Source: https://brand.github.com/GitHub_Logos.zip (retrieved November 14, 2026),
linked from https://brand.github.com/brand-identity/copilot.

- `assets/icon-light.svg`: `GitHub Logos/SVG/Copilot_Icon_Black.svg`.
- `assets/icon-dark.svg`: `GitHub Logos/SVG/Copilot_Icon_White.svg`.

These are unchanged official 96-by-96 SVG assets: black for light backgrounds
and white for dark backgrounds. Codex's plugin metadata selects the theme;
Claude's single listing icon and Codex skill metadata use the black variant.

GitHub's current brand guide identifies the Copilot mascot as retired, although
these assets remain in its official download. They are retained here to provide
the requested recognizable Copilot icons. GitHub and Copilot marks belong to
GitHub; the skill's MIT license does not grant trademark rights. Use is subject
to GitHub's brand guidelines: https://brand.github.com/foundations/logo.
