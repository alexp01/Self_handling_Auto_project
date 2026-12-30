---
name: spec-creation
description: Create a new spec file in specs/ for a page of the website under test. Use when the user asks to create or write specs for a page.
---

Site: https://www.w3schools.com/playwright/practice/index.html
One spec per page: specs/<page>.md (login, todo, signup, shop, actions, navigation).

1. If the spec already exists, stop and suggest spec-update.
2. Explore the live page with the Playwright browser. Do not guess its content.
3. Combine what you see with the behaviour the user described. If they differ, ask; do not choose.
4. Write the spec in the format below: main flows first, then the important error cases.
5. Show the full spec and wait for approval before creating the file.

## Format

# <Page> spec

URL: <page url>

## <PAGE>-01: <short title>
**Steps:**
1. <user action>

**Expected:**
- <visible result>
