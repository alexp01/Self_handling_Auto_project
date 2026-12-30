---
name: update-test
description: Update existing Playwright tests in tests/ after a spec changed. Use when the user asks to update tests, or after spec-update.
---

Input: a page or scenario IDs. If missing, ask.

1. Read specs/<page>.md and tests/<page>.spec.ts. If the test file does not exist, stop and suggest create-test.
2. Compare them by scenario ID and list: tests to add, change and remove.
3. Explore the live page if steps or locators changed. Do not guess.
4. Show the changes as a diff and wait for approval before editing. Follow the rules in ../create-test/SKILL.md.
5. Change only the affected tests, then run the whole file.
6. If the site does not match the spec, stop and report it; never change the expected result to make it pass.
7. Report the real run result per scenario ID.
