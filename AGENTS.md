# FitPilot AI Codex Guidance

FitPilot AI is a production-quality SaaS built with Next.js App Router, React, TypeScript, Tailwind CSS, and shadcn/ui.

## Engineering Rules

- Work in small, reviewable changes.
- Prefer simple solutions over clever abstractions.
- Follow the existing project structure before creating new folders.
- Preserve existing working behavior unless the requested task requires a change.
- Do not change unrelated files or implement features outside the requested scope.
- Do not add packages without explaining why they are required.

## TypeScript

- Use strict TypeScript.
- Do not use `any` unless there is a documented technical reason.
- Prefer precise types, `unknown`, or narrowed values over weakening type safety.

## Validation

- Run available formatting, linting, type-checking, and relevant tests after changes.
- Inspect the final diff before finishing.
- If validation cannot run, state the exact blocker.

## Communication

- Summarize every changed file.
- Explain important code line by line when requested.
- Suggest a conventional commit message.
- Stop after the requested task is complete.

## Active Skills

Respect active Caveman, Ponytail, and Superpowers instructions when present. Do not duplicate their full guidance here; apply them alongside these repository rules.
