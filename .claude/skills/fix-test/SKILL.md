---
name: fix-test
description: Finds why a Playwright test fails or is flaky, and proposes a fix. Use when a test fails, times out, passes only sometimes, or the user asks to debug, fix, repair or heal tests.
---

# Fix a failing test

Input: scenario IDs. If missing, use the failures of the last run.

The goal is to find the **cause**, not to get a green run. A failing test may be right.

## Steps

1. Collect the facts: the error, the line, test-results/<test>/error-context.md, and the trace (`npx playwright show-trace <trace.zip>`). Copy what you need first: the next run deletes test-results/.
2. Read the scenario in specs/ and the test. Check what changed recently: `git log -p -5 -- tests/<page>.spec.ts specs/<page>.md`
3. Run the test alone, 3 times: `npx playwright test -g "<ID>" --repeat-each=3`
   - Always fails → step 4
   - Fails sometimes → see "Flaky tests"
   - Always passes → it may depend on other tests or on the network. Run the whole file.
4. Do the steps on the live page with the Playwright browser. Do not guess.
5. Name the cause with the table below, and the fact that proves it.
6. If the test is wrong, show the fix as a diff and wait for approval. Follow the rules in ../create-test/SKILL.md.
7. After the fix, run the test 3 times, then the whole file, and report the real result.

With several failures, look for a common cause first (site down, login broken, shared helper). Then fix one at a time.

## Find the cause

| Sign | Likely cause | What to do |
|---|---|---|
| "waiting for locator", element visible on the page | Test: name or role changed | Fix the locator |
| "strict mode violation" | Test: locator finds several elements | Make it more precise, no `.first()` |
| Different text or number, page as in the spec | Test: wrong expected value | Fix it to match the spec |
| Different text or number, page differs from the spec | Site: possible bug | Report it, do not change the test |
| Page changed on purpose | Spec is out of date | Ask, then suggest spec-update |
| `page.goto` timeout, `net::ERR_...` | Network or site down | Report it, run again later |
| Many unrelated tests fail together | Network, site or setup | Check the site first, do not touch the tests |
| "Expected to fail, but passed" | Known bug is fixed | Check it, then suggest spec-update and remove `test.fail()` |
| Fails only in Docker or Jenkins | Environment | Check the certificate, old image, unpushed changes |
| Passes alone, fails with others | Test: shared data or order | Make it independent |

If you are not sure between site and test, say so and ask. Give the scenario ID, the expected result and what the page really does.

## Flaky tests

- Measure first: `--repeat-each=10`, then the same with `--workers=1`. If it only fails in parallel, look for shared data.
- Usual causes: a check that does not wait, an action before the page is ready, an animation, or waiting for a response after the click instead of before.
- After the fix, run the same number of times again. "Passed once" proves nothing.

## Never do this to make a test pass

- Change an expected result, remove a check, or make it weaker
- Skip the test, or add `test.fail()` without a bug confirmed by the user
- Add `waitForTimeout`, `networkidle`, `force: true`, retries or a longer timeout

After 3 failed attempts, stop. Report what you tried and what you know.

## Report

For each test: ID, cause (test, site, spec or network), proof, and the fix or the next step. For a possible bug, add the steps, the expected result and the actual result.
