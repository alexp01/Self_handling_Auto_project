---
name: spec-update
description: Updates an existing spec in specs/ from a text describing what changed on the page. Use when the user asks to change, add, correct or remove scenarios, when a feature changes, or when a bug is confirmed or fixed.
---

# Update a spec

Input: the page, and a text describing what changed. If either is missing, ask.

## Steps

1. Read the whole specs/<page>.md. If it does not exist, stop and suggest spec-creation.
2. List every scenario the change affects, including indirect ones. Example: a new "priority" on ToDo items may also affect the order, the filters and the counter.
3. If the text is unclear, or contradicts another scenario, ask before writing.
4. Check the live page with the Playwright browser. If the change is not online yet, say so and still write what the user described.
5. Show the changes as a diff and wait for approval before editing. Follow the format and writing rules in ../spec-creation/SKILL.md.
6. After editing, report the IDs added, changed and removed, and suggest update-test (or create-test if the page has no tests).

## Which change to make

| Situation | What to do |
|---|---|
| Behaviour changed | Edit the scenario, keep its ID |
| New behaviour | Add a scenario with the next number |
| Behaviour removed | Remove the scenario; its ID is never used again |
| One scenario must be split | Keep the ID for the main part, add a new ID for the other |
| Bug confirmed by the user | Keep the correct expected result, add the "Known bug" line |
| Bug fixed | Check on the live page, then remove the "Known bug" line |
| Only the wording changes | Edit it and say that the tests are not affected |

## Rules

- Change only what the text asks for. If you notice another problem, mention it, do not fix it.
- Never renumber: tests, reports and bug tickets use these IDs.
- The next number is the highest one ever used plus 1. Check removed ones with:
  `git log -p -- specs/<page>.md | grep -oE '[A-Z]+-[0-9]+' | sort -u`

## Watch out for

- **"The test fails, so update the spec."** First find out if the site has a bug. A spec changes because the requirement changed, not to make a test pass.
- **Scenarios that now contradict each other**, for example two different texts for the same error.
- **Shared behaviour.** The login, or a menu text, may appear in the specs of other pages. Search all of specs/.
- **Vague requests** such as "update the prices". Ask which ones, and the new values.
