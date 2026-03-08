# AGENTS.md

## Purpose

This repository contains a small demonstration application
named **Contact Ledger**.

The goal of this project is to showcase:

- React
- TypeScript
- SQL schema design
- REST API structure
- clear engineering judgment

This is **not** intended to be a production-scale application.
It should stay intentionally small, easy to review, and easy to
understand in under 10 minutes.

The source of truth for product scope is `SPEC.md`.

---

## Primary Working Rules

When making changes in this repository:

1. Read `SPEC.md` first.
2. Implement **one ticket at a time**.
3. Do **not** start future tickets unless explicitly asked.
4. Keep the codebase small and readable.
5. Prefer clear, explicit code over clever abstractions.
6. Minimize dependencies.
7. Preserve separation between client, server, and SQL artifacts.
8. After each task, summarize:
   - what changed
   - what files were created or updated
   - any deferred items
   - how to run or verify the work

---

## Scope Control

This project should remain a compact interview-quality code sample.

Prioritize:

- readability
- maintainability
- type safety
- clean structure
- sensible naming
- reviewability

Do **not** add complexity unless the current ticket clearly requires it.

Avoid adding:

- authentication
- authorization
- background jobs
- external services
- websocket infrastructure
- state management libraries unless clearly needed
- ORMs unless explicitly requested
- styling frameworks unless explicitly requested
- unnecessary design systems
- Docker or deployment infrastructure unless explicitly requested

---

## Expected Stack Direction

Unless a later instruction overrides this, prefer:

### Client

- Vite
- React
- TypeScript
- simple component structure
- minimal CSS

### Server (Stack)

- Node.js
- TypeScript
- a lightweight REST API framework such as Express

### Data

- SQL schema files in `/sql`
- simple repository/data-access layer
- no heavy abstraction unless requested

---

## Repository Intent

The app should represent a small operational dashboard
for managing contacts and balances.

Current product goals are defined in `SPEC.md`, including:

- a table of contacts
- debt/credit balance display
- last status display
- row click behavior
- deferred modal editing flow
- REST endpoints for CRUD operations

Do not invent product requirements beyond the spec unless necessary
to complete the current ticket. If a small assumption is required,
choose the simplest reasonable option and document it.

---

## Coding Standards

### General

- Use Prettier for code formatting.
- The repository contains a root Prettier configuration.
- Run `yarn format` before finishing significant work if formatting changes may
  have occurred.
- Avoid manual formatting that conflicts with the Prettier configuration.
- Use TypeScript throughout where applicable.
- Avoid `any`.
- Prefer explicit types at module boundaries.
- Use descriptive names.
- Keep functions focused.
- Keep files reasonably small.
- Use braces for all conditionals, even single-line branches.
- Avoid premature abstraction.
- Avoid deeply nested logic where possible.

### React

- Prefer function components.
- Keep presentation and logic reasonably separated.
- Extract utility logic from components when it improves readability.
- Avoid overusing custom hooks unless they clearly help.
- Keep component props typed explicitly.

### Server

- Keep route handlers small.
- Separate routing, request handling, and data access where practical.
- Avoid embedding large SQL statements directly in route declarations
  if a repository layer is present.
- Return JSON consistently.
- Use readable error handling.

### SQL

- Keep schema easy to review.
- Use explicit column names.
- Preserve 2-decimal precision for balances.
- Ensure each table row has a unique ID.
- Use timestamps where required by the spec.

---

## File and Folder Expectations

Prefer a structure close to:

```text
contact-ledger/
  SPEC.md
  AGENTS.md
  sql/
  client/
  server/
```

Within the client and server apps, prefer conventional file names
and straightforward organization.

Do not introduce unusual folder conventions unless there is a strong reason.

---

## Ticket Execution Protocol

When asked to implement a ticket from `SPEC.md`:

1. Identify the exact ticket ID and title.
2. Limit work to that ticket.
3. Avoid unrelated refactors.
4. If a small supporting change is required, keep it minimal.
5. Preserve future flexibility for later tickets.
6. At the end, report:
   - acceptance criteria addressed
   - files changed
   - any assumptions made
   - anything intentionally left for later tickets

---

## Reviewability Requirement

A reviewer should be able to:

- understand the purpose of the project quickly
- run it locally without confusion
- inspect the code without needing hidden context
- see evidence of sound engineering choices without reading a large codebase

Prefer straightforward implementations that communicate judgment clearly.

---

## Dependency Policy

Before adding a dependency, ask:

1. Is it necessary for the current ticket?
2. Does it materially simplify the implementation?
3. Would a reviewer expect it in a small sample like this?

If the answer is no, do not add it.

Prefer platform/library defaults when reasonable.

---

## Communication Style for Agent Output

After completing work, provide a concise summary with:

- completed ticket
- files created/updated
- commands to run
- any assumptions
- deferred items

Do not claim work was completed if it was not actually implemented.

Do not describe future tickets as done.

---

## Current App Name

- Human-readable name: **Contact Ledger**
- package name: `contact-ledger`

Use these names consistently unless explicitly instructed otherwise.
