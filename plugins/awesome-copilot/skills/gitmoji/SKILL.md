---
name: gitmoji
description: 'Generates commit messages following the gitmoji convention (https://gitmoji.dev) — picks the right emoji for the intent of the change and writes a short message in the style of the FastAPI author (tiangolo). Use when asked to "write a gitmoji commit", "add an emoji to my commit message", "which gitmoji should I use", "gitmoji this change", or when a project uses gitmoji-style commit messages. Works from a git diff, staged changes, or a plain description of the change. Generates the message only — does not run git commands.'
license: MIT
---

# Gitmoji

Generates commit messages that follow the [gitmoji](https://gitmoji.dev/) convention: every commit starts with an emoji that identifies the intent of the change at a glance. Given a diff, a list of staged files, or a plain description of a change, this skill picks the single most appropriate gitmoji and writes a concise, well-formed commit message around it.

This skill **only generates the message** — it never runs `git commit` or any other git command. The output is a copyable message for the user to use.

## When to Use This Skill

- User says "write a gitmoji commit", "gitmoji this change", or "add an emoji to my commit message"
- User asks "which gitmoji should I use for this?"
- User pastes a git diff or describes a change in a project that uses gitmoji-style commit history
- User wants an expressive, scannable commit history using emojis

**When not to use:** if the project follows plain [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, ...) without emojis, follow that style instead.

## Message Format

Follow the style of Sebastián Ramírez (tiangolo), as in FastAPI, Typer and SQLModel:

```
<emoji> <Verb> <what changed> [(#PR)]
```

- **emoji** — exactly one gitmoji, as the Unicode character, never a `:shortcode:`
- **Verb** — an imperative verb with a capital first letter: Add, Update, Fix, Remove, Upgrade, Use, Refactor, Simplify, Drop, Tweak, Move, Rename, Document
- **what changed** — a short phrase; name the part of the project in the phrase, never as a scope
- **(#PR)** — the pull request number, only when the commit merges a pull request

Examples:

```
✨ Add multi-tenant support to the billing service
🐛 Prevent token refresh loop on expired sessions in auth
♻️ Extract pagination logic into a shared helper
🐛 Fix `Depends(max_concurrency=...)` with postponed annotations (#16974)
⬆️ Upgrade `ruff` to 0.15.6
🙈 Update gitignore, include all coverage files
```

Rules:

- No scope in parentheses and no `type:` prefix
- Put function names, options, packages, commands and file paths in backticks
- Join two closely related changes with a comma rather than "and" when it reads well
- No trailing period
- Keep the subject short: about 40 characters is typical, 72 at most

## How It Works

### Step 1: Understand the Change

Work from whatever the user provides:

1. **A git diff** — read it and identify what changed and why
2. **A list of staged/modified files** — infer intent from file names and paths
3. **A plain description** — use it directly

If the intent is genuinely ambiguous (e.g. "updated auth.js" could be a fix, a feature, or a refactor), ask one short clarifying question rather than guessing.

### Step 2: Identify the Dominant Intent

Determine the primary purpose of the change. Common intents and their gitmojis:

| Emoji | Shortcode | Intent |
|-------|-----------|--------|
| ✨ | `:sparkles:` | Introduce new features |
| 🐛 | `:bug:` | Fix a bug |
| 🚑️ | `:ambulance:` | Critical hotfix |
| 📝 | `:memo:` | Add or update documentation |
| ♻️ | `:recycle:` | Refactor code (no behavior change) |
| ✅ | `:white_check_mark:` | Add, update, or pass tests |
| ⚡️ | `:zap:` | Improve performance |
| 🎨 | `:art:` | Improve structure / format of the code |
| 🔥 | `:fire:` | Remove code or files |
| 🔒️ | `:lock:` | Fix security or privacy issues |
| ⬆️ | `:arrow_up:` | Upgrade dependencies |
| 🔧 | `:wrench:` | Add or update configuration files |
| 💄 | `:lipstick:` | Add or update the UI and style files |
| 💥 | `:boom:` | Introduce breaking changes |
| 🚨 | `:rotating_light:` | Fix compiler / linter warnings |
| 🌐 | `:globe_with_meridians:` | Internationalization and localization |

This is only the most common subset — **always consult [`references/gitmoji-reference.md`](references/gitmoji-reference.md) for the full official list of 75 gitmojis** before settling on one; a more specific emoji often exists (e.g. 🩹 for a trivial fix, ✏️ for a typo, 🚚 for a file move).

### Step 3: Pick Exactly One Emoji

Rules for ambiguous cases:

- **Specific beats generic** — a typo fix is ✏️, not 🐛; moving files is 🚚, not ♻️; a trivial non-critical fix is 🩹, not 🐛
- **Tests:** ✅ for adding/updating passing tests; 🧪 only for intentionally failing tests (e.g. TDD red step)
- **Fix vs hotfix:** 🚑️ only for urgent production fixes; everyday bug fixes are 🐛
- **Security fix:** 🔒️ wins over 🐛 when the bug is a security issue
- **Formatting-only changes:** 🎨 for code structure/formatting; 💄 only for UI/style files (CSS, themes) and settings that change only looks
- **CI:** 👷 for anything in CI or GitHub Actions workflows; 💚 only when fixing a broken build
- **Ignore files:** 🙈 for `.gitignore` changes
- **Images and logos:** 🍱 for adding or updating assets
- **Contributors and sponsors:** 👥 for people lists; 🔧 for sponsor or other config data
- **Releases:** 🔖 with the subject `Release version X.Y.Z`
- **Dependencies:** ⬆️ with the subject ``Upgrade `package` to X.Y``; ➕ and ➖ for adding and removing one
- **Apps and packages:** ➕ and ➖ for any app or package in a `Brewfile`, never 🔥; ➕ when one app replaces another
- **Settings:** 🔧 for turning a setting on or off, or giving it a new value, never ✨ or 🔥; 💄 when the setting changes only looks, such as a font size or theme
- **New features:** ✨ only for something new the user can do
- **Deletions:** 🔥 only for deleting the project's own code or files
- **One emoji per commit** — never stack emojis; if two intents feel equally dominant, see mixed changes below

### Step 4: Write the Message

- Imperative mood: "Add", "Fix", "Remove" — not "Added" or "Fixes"
- Capitalize the first word after the emoji; no trailing period
- Keep the subject line under 72 characters including the emoji
- Never add a scope; say which part changed in plain words if it matters
- Leave out the body in most commits. Add one (separated by a blank line) only when the *why* is not obvious from the subject

### Step 5: Output

Produce the commit message in a copyable code block, followed by one line explaining why that gitmoji was chosen. Do **not** execute `git commit`.

**Example output:**

```
🐛 Prevent token refresh loop on expired sessions

Expired sessions triggered a refresh that failed validation and
re-triggered itself, crashing the app. A recursion guard now aborts
the cycle and returns a clean 401.
```

> **Why 🐛:** the change corrects incorrect runtime behavior — a bug fix, not urgent enough for 🚑️.

## Edge Cases

| Situation | How to Handle |
|-----------|---------------|
| Mixed changes (e.g. feature + refactor in one diff) | Pick the emoji for the *dominant* intent, and suggest splitting into separate commits if the concerns are unrelated |
| Breaking change | Use 💥 as the intention and describe the break in the body |
| Revert | ⏪️ `Revert "<original subject>"` |
| Merge commit | 🔀 `Merge branch '<name>' into <target>` |
| Initial commit | 🎉 `Begin project` |
| Work in progress | 🚧 with a clear note of what remains |
| No matching emoji feels right | Re-scan the [full reference](references/gitmoji-reference.md); if still nothing fits, fall back to the closest generic intent (✨, 🐛, or ♻️) |

## Quick Reference

```bash
# Get your staged diff to paste into Copilot
git diff --staged

# Check recent subjects in the repo
git log --oneline -10
```

See [`references/gitmoji-reference.md`](references/gitmoji-reference.md) for the complete official gitmoji list.
