# Self-handling Auto project

Automated tests for the [W3Schools Playwright practice site](https://www.w3schools.com/playwright/practice/index.html), written with Playwright and TypeScript.

The expected behaviour of each page is described in a spec, and the tests are created from the specs. Claude Code skills handle the repetitive work.

## Structure

| Path | Content |
|---|---|
| `specs/` | One spec per page, with numbered scenarios (e.g. `TODO-01`) |
| `tests/` | One test file per page; each test name starts with its scenario ID |
| `.claude/skills/` | The Claude Code skills |
| `playwright.config.ts` | Playwright settings |
| `allurerc.mjs` | Allure report settings |
| `Dockerfile` | Image to run the tests in Docker |
| `Jenkinsfile` | Script of the local Jenkins job |

Pages covered: Login, ToDo, SignUp, Shop, Actions, Navigation.

## Skills

| Skill | Use |
|---|---|
| `/spec-creation <page>` | Create the spec of a page |
| `/spec-update <page> <what changed>` | Update an existing spec |
| `/create-test <page>` | Create the tests from a spec |
| `/update-test <page>` | Update the tests after a spec change |
| `/fix-test <scenario ID>` | Find why a test fails and propose a fix |
| `/run-tests <local, docker or jenkins> <page>` | Run the tests and summarise the result |
| `/explore-page <page>` | Explore a page to find bugs and missing scenarios |

Each skill shows its result for review before changing any file.

## Run the tests

You need Node.js. The tests run only on Chromium.

```bash
npm install                            # first time only
npx playwright install chromium        # first time only
npm test                               # all tests + Allure report
npm test -- tests/todo.spec.ts         # one page
npm test -- -g "TODO-01"               # one scenario
npm test -- --headed                   # watch the browser
npx playwright test --debug            # step by step, no Allure report
open allure-report/index.html          # open the Allure report
```

Each run replaces the previous Allure report. Playwright's own report is also available with `npx playwright show-report`.

## Run in Docker

```bash
# Build (again after changing a test or the config)
docker build --secret id=ca,src=$HOME/.zscaler-root.pem -t playwright-tests .

# Run all tests (add tests/todo.spec.ts at the end for one page)
docker run --rm --init --ipc=host -v "$PWD/allure-report:/app/allure-report" playwright-tests

# Open the report
open allure-report/index.html
```

- The `--secret` part passes the company certificate (Zscaler). Without Zscaler, leave it out.
- The image trusts that certificate, so do not share it outside the company.
- The message `Could not clean output directory: EBUSY` is harmless.

## Run in Jenkins

The local Jenkins job [playwright-tests](http://localhost:8080/job/playwright-tests/) reads the `Jenkinsfile` and the tests from the `main` branch on GitHub, builds the Dockerfile and runs the tests in it. Docker Desktop must be running.

**Push your changes first:** Jenkins runs what is on GitHub, not the files on your Mac.

1. Open the job and click **Build with Parameters**.
2. Leave `TESTS` empty for all tests, or enter one page, e.g. `tests/todo.spec.ts`.
3. Open **Allure Report** on the build page.

- Job settings: Pipeline script from SCM, Git, branch `*/main`, script path `Jenkinsfile`. The Jenkins Git plugin is needed.
- `/run-tests jenkins` needs a Jenkins API token in `JENKINS_USER` and `JENKINS_TOKEN`.

## Known bugs of the site

- `SIGNUP-05`: the profile photo accepts files that are not pictures. The test is marked as an expected failure: it shows a ✘ in the list but does not fail the run. When the site is fixed the run fails, and the mark must be removed.
