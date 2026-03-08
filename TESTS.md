# TESTS.md

## Purpose

This file defines the testing approach for Contact Ledger.

The goal is to keep the test strategy small, practical, and consistent with
this project's size. Tests should protect behavior that matters without
turning the repository into a large testing exercise.

This repository is an interview-quality sample project, not a
production-scale system.

---

## Testing Stack

Use the following testing tools unless explicitly instructed otherwise:

- **Vitest** for unit tests
- **Supertest** for server API integration tests
- **React Testing Library** for client component tests

Do **not** introduce heavier frameworks or end-to-end tooling unless
explicitly requested.

The project should remain on a lightweight testing stack.

---

## General Principles

When adding tests:

- Prefer small, focused tests
- Prefer behavior-focused assertions
- Keep tests readable
- Avoid testing implementation details
- Avoid unnecessary mocking when simple real dependencies are practical
- Avoid broad snapshot tests unless clearly justified
- Do not introduce large custom testing helpers unless they simplify the
  suite meaningfully

Tests should protect **important behavior contracts**, not internal
implementation details.

---

## Ticket Rule

Whenever a ticket from `SPEC.md` is implemented, add or update the most
relevant tests for that ticket according to this file.

Do not add tests purely for quantity. Add the tests that provide the
**highest regression protection** for the change.

---

## CDT-17 Minimum Required Test Set

CDT-17 introduces the **initial test layer** for this repository.

This should be a **small, high-signal test set only**.

Minimum expected coverage:

- one unit test file for `formatBalance`
- one server integration test file for `GET /api/contacts`
- one client component test verifying the `App` contact loading and
  rendering flow

Do **not** expand beyond this minimum unless a small additional test is
clearly required for the current implementation.

The goal is to demonstrate testing discipline without overbuilding the
suite.

---

## What to Test

Prioritize tests for:

- data mapping
- request validation
- API response shapes
- status codes
- render states
- loading states
- empty states
- key user interactions
- utility logic with business value

Do not over-test trivial pass-through code unless the test protects an
important contract.

---

## Unit Test Guidance

Use unit tests for:

- formatters
- data mappers
- validation helpers
- small pure utilities
- response-shaping helpers
- transformation logic between DB rows and API models

Unit tests should:

- avoid real database calls
- avoid network calls
- keep setup minimal
- focus on one behavior per test when practical

Example target for CDT-17:

- `client/src/utils/formatBalance`

---

## Server Integration Test Guidance

Use integration tests for server behavior such as:

- route success cases
- route validation failures
- not-found cases
- JSON response shapes
- expected status codes

Server integration tests should:

- use **Supertest**
- exercise the **Express app through HTTP requests**
- prefer importing the Express app directly rather than binding a live
  server port
- avoid asserting internal implementation details

For CDT-17 specifically:

Prefer testing:

```api
GET /api/contacts
```

Verify:

- HTTP success status
- object-wrapped JSON response
- presence of a `contacts` array

Avoid introducing complex database test infrastructure unless strictly
necessary for this initial test layer.

---

## Client Component Test Guidance

Use client component tests for:

- loading state rendering
- empty state rendering
- successful table rendering
- parsing object-wrapped API responses
- row click behavior
- important UI event handling

Client tests should:

- use **React Testing Library**
- assert what the user can see or do
- avoid testing component internals

For CDT-17:

Prefer mocking `fetch` rather than building a deeper integration setup.

The initial component test should verify that:

- the client loads contact data
- the object-wrapped API response is parsed correctly
- contact rows render in the table

---

## File Naming and Placement

Use the following naming conventions:

- `*.test.ts`
- `*.test.tsx`

Prefer colocating tests near the code they exercise unless there is a
strong reason not to.

Examples:

```text
server/src/routes/contactRoutes.test.ts
client/src/utils/formatBalance.test.ts
client/src/App.test.tsx
```

---

## Minimal Tooling Expectations

The initial testing layer should require only minimal dependencies.

Likely packages:

- `vitest`
- `supertest`
- `@testing-library/react`
- `@testing-library/jest-dom`
- `jsdom`

Add **only what is necessary** to support the initial test set.

Avoid introducing:

- coverage tooling
- snapshot-heavy setups
- elaborate testing utilities

---

## Response Shape Rule

All API responses must return JSON objects.

Tests for server routes and client consumers should reflect this rule.

Examples:

```json
{ "contacts": [] }
```

```json
{ "contact": { "id": "..." } }
```

```json
{ "error": "Contact not found" }
```

---

## Scope Control

Keep the testing setup proportional to the project.

Do **not** introduce:

- Cypress
- Playwright
- Jest
- Storybook-based testing workflows
- Docker-only test flows
- elaborate custom test harnesses

Unless explicitly requested.

---

## Test Review Standard

A good test change for this project should be:

- small
- readable
- relevant to the ticket
- valuable for regression protection
- easy for a reviewer to understand quickly

When in doubt, choose the **simplest test that proves the required
behavior**.
