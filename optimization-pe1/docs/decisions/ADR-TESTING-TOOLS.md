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

- Vitest provides a consistent test runner for unit and component tests and integrates with the existing Vite configuration.
- Component tests use a simulated DOM, while Playwright provides real-browser testing.
- Playwright browser installations and StrykerJS mutation runs introduce additional setup and execution costs.
- Mutation testing will initially focus on pure logic modules, such as validation, filtering, sorting, and carousel logic.
- The effectiveness and practicality of these tools will be evaluated through actual usage.