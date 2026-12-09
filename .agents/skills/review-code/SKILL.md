---
name: review-code
description: Review diffs, commits, or selected files in absol-acomp for actionable bugs and regressions. Use when asked to review code or check a change before committing.
---

# Review code in absol-acomp

Use the repository's AGENTS.md for build and component conventions. Review the requested files or revision. When no scope is specified, inspect both staged and unstaged changes and relevant untracked files. Read affected callers and adjacent code to establish the behavior before and after the change.

Prioritize checks specific to the affected code:

- For component changes, trace registration and normal use through ACore, the install flow, and the corresponding demo. Check tag changes, CSS side-effect imports, and public exports when affected.
- For UI lifecycle changes, trace resource ownership through attach, hide, remove, and reopen. Check that listeners, timers, observers, and media players are released and that pending callbacks cannot recreate resources after teardown.
- For Finder changes, check compatibility with backends that omit optional stat fields or filesystem methods. Trace preview dispatch for known text, binary files, and missing metadata.
- For behavior that depends on DOM or layout, use the relevant demo or browser-run test when available. State what remains unverified.

Report findings in priority order with a file and line, the concrete trigger, and the user-visible impact. Keep each finding to one actionable issue. If there are no actionable findings, say so and mention any material verification gaps. Apply fixes only when requested.
