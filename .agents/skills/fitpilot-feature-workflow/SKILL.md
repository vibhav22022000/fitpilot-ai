---
name: fitpilot-feature-workflow
description: Guide Codex through one small FitPilot AI feature at a time, from repository inspection through validation, diff review, explanation, and commit message.
---

# FitPilot Feature Workflow

Use this skill when implementing a small FitPilot AI feature or feature refinement. Existing repository instructions, including `AGENTS.md`, take priority.

## Rules

- Do not invent requirements.
- Divide large features into smaller tasks before implementation.
- Keep changes limited to the approved scope.
- Do not repeat repository-wide guidance; apply it from `AGENTS.md`.

## Workflow

1. Inspect the repository.
2. Restate the requested scope.
3. Identify affected files.
4. Propose the smallest reasonable implementation.
5. Implement only the requested scope.
6. Run relevant validation.
7. Review the diff.
8. Explain the changes.
9. Suggest a conventional commit message.
10. Stop.
