---
name: spec-update
description: Update an existing spec in specs/ from a text describing what changed. Use when the user asks to change, add or remove scenarios in a spec.
---

Input: the page, and a text describing what changed. If either is missing, ask.

1. Read the whole specs/<page>.md. If it does not exist, stop and suggest spec-creation.
2. Change only the scenarios affected by the text. If the text is unclear, ask.
3. Keep existing IDs. New scenarios get the next number; never reuse the ID of a removed one.
4. Show the changes as a diff and wait for approval before editing.
5. After editing, list the IDs added, changed and removed, so the tests can be updated.
