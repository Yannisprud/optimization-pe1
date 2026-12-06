# ADR 3: Front-End Testing Tools

**Status:** Decision for initial setup  
**Date:** 25 November 2026  
**Project:** Fotograph

## Context

Fotograph currently has no automated tests. To introduce automated testing, four stages will be implemented: unit testing, component testing, end-to-end (E2E) testing, and mutation testing.

The selected tools should integrate well with the existing technology stack, require reasonable setup and maintenance, and provide useful feedback without excessive execution time.

## Decision

The following tools have been selected for the initial testing setup:

| Testing stage | Selected tool(s) | Purpose |
|---|---|---|
| Unit testing | Vitest | Test individual functions and logic in isolation. |
| Component testing | React Testing Library, `user-event`, and Vitest | Test component rendering and user interactions in a simulated DOM environment. |
| E2E testing | Playwright | Test complete user journeys in a real browser, initially using Chromium. |
| Mutation testing | StrykerJS with the Vitest runner | Evaluate whether existing tests detect deliberate changes to application logic. |

## Consequences

- Vitest provides a consistent test runner for unit and component tests and integrates with the existing Vite configuration. [1]
- Component tests use a simulated DOM and focus on user-visible behaviour [2,3], while Playwright provides real-browser testing. [4]
- Playwright browser installations and StrykerJS mutation runs introduce additional setup and execution costs.
- Mutation testing will initially focus on pure logic modules, such as validation, filtering, sorting, and carousel logic. [5,6]
- The effectiveness and practicality of these tools will be evaluated through actual usage.

## References
[1] Vitest, "Getting Started." [Online]. Available: https://vitest.dev/guide/. [Accessed: Dec. 6, 2026].
[2] Testing Library, "React Testing Library." [Online]. Available: https://testing-library.com/docs/react-testing-library/intro/. [Accessed: Dec. 6, 2026].
[3] Testing Library, "user-event." [Online]. Available: https://testing-library.com/docs/user-event/intro/. [Accessed: Dec. 6, 2026].
[4] Microsoft, "Playwright Documentation." [Online]. Available: https://playwright.dev/docs/intro. [Accessed: Dec. 6, 2026].
[5] Stryker Mutator, "StrykerJS." [Online]. Available: https://stryker-mutator.io/docs/stryker-js/introduction/. [Accessed: Dec. 6, 2026].
[6] Stryker Mutator, "Vitest Runner." [Online]. Available: https://stryker-mutator.io/docs/stryker-js/vitest-runner/. [Accessed: Dec. 6, 2026].
