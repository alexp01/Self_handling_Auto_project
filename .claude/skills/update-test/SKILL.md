---
name: update-test
description: Updates existing Playwright tests in tests/ so they match a changed spec. Use when the user asks to update or sync tests, after spec-update, or when specs and tests no longer match. For a failing test whose spec did not change, use fix-test.
---

# Update tests after a spec change

Input: a page or scenario IDs. If missing, ask.

## Steps

1. Read specs/<page>.md and tests/<page>.spec.ts. If the test file does not exist, stop and suggest create-test.
2. Compare the IDs. `<` is missing in the tests, `>` is no longer in the spec:
   ```bash
   diff <(grep -oE '^## [A-Z]+-[0-9]+' specs/<page>.md | cut -c4- | sort) \
        <(grep -oE "^test\('[A-Z]+-[0-9]+" tests/<page>.spec.ts | cut -c7- | sort)
   ```
3. Compare the content of the scenarios that exist on both sides: title, steps, every "Expected" line, "Known bug" line. Same IDs do not mean same content. `git diff` and `git log -p -- specs/<page>.md` show what changed.
4. Run the file before changing anything, to know what already failed.
5. Explore the live page if steps or locators changed. Do not guess.
6. Show the list of tests to add, change and remove, with the diff. Wait for approval before editing. Follow the rules in ../create-test/SKILL.md.
7. Change only the affected tests. Run them 3 times (`--repeat-each=3`), then the whole file.
8. Report the real run result per scenario ID, and compare it with step 4.

## Which change to make

| In the spec | In the test |
|---|---|
| New scenario | New test, placed in ID order |
| Changed steps or expected result | Same change, and check that the description is still true |
| Changed title | Rename the test, keep the ID |
| Removed scenario | Remove the test, and helpers nobody uses any more |
| "Known bug" added | Add `test.fail()` just before the check that fails |
| "Known bug" removed | Remove `test.fail()`; the test must now really pass |

## Watch out for

- **Shared helpers**: a change in `addItems` or `login` affects every test in the file. Run all of them.
- **Old checks left behind**: when an expected result is replaced, remove the old check too.
- **Weaker tests**: do not replace an exact check by a loose one (`toHaveText` by `toBeVisible`) unless the spec became less strict.
- **The site does not match the new spec**: the change may not be online yet, or it is a bug. Stop and report it; never change the expected result to make it pass.
- **Renamed tests** start a new history in Allure. This is normal.
