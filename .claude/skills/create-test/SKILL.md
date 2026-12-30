---
name: create-test
description: Creates Playwright tests in tests/ from an existing spec in specs/, then runs them. Use when the user asks to create, write, generate or automate tests for a page or scenario that has no test yet.
---

# Create tests from a spec

Input: a page (all its scenarios) or scenario IDs. One test file per page: specs/<page>.md → tests/<page>.spec.ts

## Steps

1. Read specs/<page>.md. If it does not exist, stop and suggest spec-creation. If a scenario already has a test, suggest update-test.
2. Read an existing file in tests/ and follow its style and helpers.
3. Explore the live page with the Playwright browser to find the locators. Do each step of the scenario for real. Do not guess.
4. Write one test per scenario, following the rules below.
5. Show the code and wait for approval before creating the file.
6. Run it: `npx playwright test tests/<page>.spec.ts --repeat-each=3`
7. If a test fails, fix locators or waits only. If the site does not match the spec, stop and report it; never change the expected result to make it pass.
8. Check that each new test can fail: change one expected value, see it fail, then restore it. A test that cannot fail checks nothing.
9. Report the real run result per scenario ID.

## Rules

**Structure**
- The test name starts with the scenario ID: `test('TODO-01: Add items', ...)`
- Each test has a description: one sentence saying what it checks, as an annotation: `{ annotation: { type: 'description', description: '...' } }`
- Check every "Expected" line of the scenario.
- Each test is independent and sets up its own data. It must pass alone, in any order and in parallel.
- Put repeated steps in a small function in the same file. Some repetition is fine if the test stays easier to read.
- Use the baseURL: `page.goto('todo.html')`, not the full address.

**Locators**, in this order:
1. `getByRole` with a name, as a user sees it
2. `getByLabel` for form fields
3. `getByText` for plain text
4. `getByTestId`
5. Short CSS as a last resort, with a reason. Never XPath or long CSS chains.

To choose one of several, use `.filter({ hasText })` or search inside a parent. Use `.first()` or `.nth()` only if the position is what you test.

**Assertions and waits**
- Use assertions that wait: `await expect(locator).toHaveText(...)`.
- Never `expect(await locator.isVisible()).toBe(true)`: it checks once, without waiting.
- Never `waitForTimeout` or `networkidle`. Wait for what the user would see.
- For lists, check everything at once: `toHaveText(['Milk', 'Bread'])` checks texts, number and order.
- Start waiting before the action for responses and new tabs: `const p = page.waitForEvent('popup')`, then click, then `await p`.

**Data**
- Dates, prices and API lists: compare with the response or a rule, not with today's value.
- Files: create them in the test with `setInputFiles({ name, mimeType, buffer })`.
- No passwords or tokens in the code. The practice site's public demo login is the only exception.

**Known bugs**
- Keep the spec's expected result and call `test.fail()` just before the check that fails. Otherwise a broken page would also count as the known bug.

## Watch out for

- **Missing `await`**: the test can pass without checking anything. Reread each line that uses `page` or `expect`.
- **`toBeHidden()` and `toHaveCount(0)`** also pass if the locator is wrong or the page has not reacted yet. First check something that proves the action is done.
- **Partial matches**: `getByLabel('Done')` also finds longer labels containing "Done". Add `exact: true`.
- **Same name twice**: with duplicate items, one locator finds two elements and the action fails.
- **Button text inside list rows**: the text of a ToDo row also contains "Delete".
- **Drag and drop**: on the Actions page `dragTo()` moves the wrong card. Use the `drag` function in tests/actions.spec.ts.
- **Browser validation bubbles** are not part of the page. Check that the field is focused and invalid.
- **Alerts, confirm boxes, iframes**: add the `page.on('dialog')` handler before the click; use `frameLocator` for iframes.
- **The site is not ours**: no load tests, and only the calls the scenario needs.
