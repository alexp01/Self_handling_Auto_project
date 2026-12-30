---
name: run-tests
description: Run the Playwright tests locally, in Docker or in Jenkins, and summarise the result. Use when the user asks to run or execute tests.
---

Input: where (local, docker or jenkins; default local) and what (page, scenario ID or all; default all).

- **local**: npm test -- <what>. For debug, add --headed.
- **docker**: use the build and run commands in Readme.md. Always build first, so the image has the latest tests.
- **jenkins**: it runs what is on GitHub (main). If there are uncommitted or unpushed changes, tell the user first. Then start the job playwright-tests (it builds the Docker image itself) and wait for its result:
  curl -fsS -u "$JENKINS_USER:$JENKINS_TOKEN" --data-urlencode "TESTS=<what>" http://localhost:8080/job/playwright-tests/buildWithParameters
  If the variables or the job are missing, stop and tell the user. Never print the token.

<what>: tests/<page>.spec.ts for a page, -g "<ID>" for a scenario (not in Jenkins), nothing for all.

1. Run, and check the exit code. If a build fails, report it; do not run an old image.
2. Report: passed, failed, and each failed scenario ID with its error in one line. Known bugs (test.fail) are not failures.
3. Give the report location: allure-report/index.html, or the Jenkins build link.
4. Do not fix anything. If tests failed, suggest fix-test.
