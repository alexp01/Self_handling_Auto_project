---
name: explore-page
description: Explore a page of the site freely to find bugs and scenarios missing from the specs. Use when the user asks for exploratory testing.
---

Input: a page, and optionally a focus (e.g. "special characters in the ToDo list").

1. Read specs/<page>.md to know what is already covered.
2. Explore the live page with the Playwright browser: unusual inputs, limits, repeated actions, Back, reload, keyboard.
3. Try each problem twice before reporting it.
4. Report, most important first:
   - Possible bugs: steps, expected, actual
   - Scenarios missing from the spec
   - What was not explored
5. Do not change any file. Suggest spec-update for the scenarios the user wants to keep.
