---
name: run-tests
description: Runs the Playwright tests locally, in Docker or in Jenkins, and summarises the result with the Allure report. Use when the user asks to run, execute, launch or start tests, or asks if the tests pass.
---

# Run the tests

Input: where (local, docker or jenkins; default local) and what (page, scenario ID or all; default all).

<what>: `tests/<page>.spec.ts` for a page, `-g "<ID>"` for a scenario, nothing for all.

## Local

- Run: `npm test -- <what>`
- See the browser: add `--headed`, and `--workers=1` for one test at a time.
- Go step by step: `npx playwright test <what> --debug` or `--ui`. These need the user at the screen and do not update the Allure report.

## Docker

- Check that Docker runs: `docker info`. If not, ask the user to start Docker Desktop.
- Use the build and run commands in Readme.md. Always build first, so the image has the latest tests.
- The first build can take several minutes. Run it in the background.

## Jenkins

- Jenkins runs what is on GitHub (main). Check with `git status -sb`: if there are uncommitted or unpushed changes, tell the user first.
- Docker Desktop must be running. The job builds the image itself.
- `JENKINS_USER` and `JENKINS_TOKEN` must be set. If they or the job are missing, stop and tell the user. Never print the token or ask for it in the chat.
- Start it for a page or all tests. The job does not support a scenario ID:
  ```bash
  curl -fsS -D - -o /dev/null -u "$JENKINS_USER:$JENKINS_TOKEN" \
    --data-urlencode "TESTS=<what>" http://localhost:8080/job/playwright-tests/buildWithParameters
  ```
- The `Location` header gives the queue item. Read `<Location>api/json` until `executable.url` appears, then `<executable.url>api/json` until `result` is no longer null. Do not use `lastBuild`: it can be another build.

## Steps

1. Say what you run and where, then run it.
2. Check the exit code of the test command itself. A pipe such as `| tail` hides it.
3. If a build fails, report it. Do not run an old image.
4. Check that the number of tests is what you expected: 0 tests, or fewer than usual, is not a success.
5. Report as below. Do not fix anything. If tests failed, suggest fix-test.

## Report

```
Local, all tests: 29 passed, 1 failed (17 s)
- TODO-05: Delete an item → expected "1 item left", got "2 items left"
Known bugs: SIGNUP-05 (fails as expected)
Report: allure-report/index.html
```

For Jenkins, give the link of the build.

## Watch out for

- **Known bugs** (`test.fail()`) show ✘ but count as passed. "Expected to fail, but passed" means the bug is fixed: say so.
- **Page load timeouts** on several tests usually mean a slow network, not broken tests. Say so and suggest running again. Do not hide the first result.
- **A test that passes on the second run** is flaky, not fine. Report it.
- **Each local or Docker run replaces allure-report/.** Do not start two at the same time, and copy the report first if the user wants to keep it.
- **`EBUSY` message** in Docker is harmless.
- **Certificate errors** (`UNABLE_TO_GET_ISSUER_CERT_LOCALLY`) mean the company certificate was not passed: check the `--secret` part of the build.
