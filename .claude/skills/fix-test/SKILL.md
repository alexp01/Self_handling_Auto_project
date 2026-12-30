---
name: fix-test
description: Find why a Playwright test fails and propose a fix. Use when a test fails, is flaky, or the user asks to fix or repair tests.
---

Input: scenario IDs. If missing, use the failures of the last run.

1. Read the error, the scenario in specs/ and the test. Run the test again alone, 3 times.
2. Look at the live page with the Playwright browser. Do not guess.
3. Name the cause:
   - **Test**: wrong locator or wait → propose a fix.
   - **Site**: it does not match the spec → report a possible bug; do not change the test.
   - **Spec**: the behaviour changed on purpose → ask, then suggest spec-update.
   - **Network or environment**: page not loading, timeouts → report it; do not change the test.
4. Show the fix as a diff and wait for approval. Follow the rules in ../create-test/SKILL.md.
5. After the fix, run the test 3 times, then the whole file, and report the real result.

Never change an expected result, skip a test or raise a timeout just to make it pass.
