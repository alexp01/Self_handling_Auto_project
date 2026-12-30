---
name: create-test
description: Create Playwright tests in tests/ from an existing spec in specs/. Use when the user asks to create, write or automate tests for a page or scenario.
---

Input: a page (all its scenarios) or scenario IDs. One test file per page: specs/<page>.md → tests/<page>.spec.ts

1. Read specs/<page>.md. If it does not exist, stop and suggest spec-creation. If a scenario already has a test, suggest update-test.
2. Explore the live page with the Playwright browser to find the locators. Do not guess them.
3. Write one test per scenario, following the rules below.
4. Show the code and wait for approval before creating the file.
5. Run it: npx playwright test tests/<page>.spec.ts --repeat-each=3
6. If a test fails, fix locators or waits only. If the site does not match the spec, stop and report it; never change the expected result to make it pass.
7. Report the real run result per scenario ID.

## Rules
- Test name starts with the scenario ID: test('TODO-01: Add items', ...)
- Each test has a description: one sentence saying what it checks, as an annotation: { annotation: { type: 'description', description: '...' } }
- Check every "Expected" line of the scenario.
- Locators: getByRole, getByLabel, getByText, then getByTestId. CSS only as a last resort.
- Use auto-waiting assertions (await expect(...)). Never waitForTimeout.
- Each test is independent and sets up its own data.
- Scenario marked "Known bug": keep the spec's expected result and add test.fail().
