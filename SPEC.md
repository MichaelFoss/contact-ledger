# Contact Debt Tracker – Specification

## Overview

This repository contains a small demonstration application intended
to showcase React + TypeScript + SQL + REST API design for
a potential employer.

The application is intentionally small and should remain easy
to review. The goal is to demonstrate engineering clarity,
sensible structure, and maintainable implementation choices
rather than production-scale completeness.

## Product Summary

Build a simple contact debt tracker that displays a table of contacts
and their current balances.

Each contact:

- is unique
- has one current net balance
- stores first name and last name separately
- stores a last status value
- stores freeform notes

The UI should initially focus on a read-friendly table view.
Clicking a row should open a modal for editing, but the modal
implementation itself is intentionally deferred until its requirements
are defined more fully.

## Constraints

- No authentication
- Use a REST API for all actions
- Every SQL table row must have a unique ID
- Monetary values are stored as signed decimal values:
  - negative = debt
  - positive = credit
  - zero = neither
- Display balances with exactly 2 decimal places
- Keep the project intentionally small

## Suggested Stack

- Vite
- React
- TypeScript
- Node + Express or equivalent lightweight REST server
- SQL database
- Minimal dependencies
- Plain CSS or minimal styling

## Domain Model

### Contact

Fields:

- `id`
- `firstName`
- `lastName`
- `balance`
- `lastStatus`
- `notes`
- `createdAt`
- `updatedAt`

### Notes on the balance field

- Stored as a signed decimal/numeric value
- Must support exactly 2 decimal places
- Negative values represent debt owed by the contact
- Positive values represent credit
- Zero represents neutral balance

## Functional Requirements

### Contact list view

The app should render a table of contacts.

Each row should display at minimum:

- full contact name (derived from first + last name)
- total balance
- last status

### Row interaction

Clicking a row should open a contact view modal.

For now:

- the row click behavior should be wired up
- the modal itself can be a placeholder or TODO state
- no detailed modal form requirements should be implemented yet

As CRUD modal flows are added:

- create should launch from a dedicated create CTA
- edit should launch from a direct per-row edit action
- delete should launch from a direct per-row delete action

### CRUD expectations

The system should be designed around RESTful operations for contacts.

Expected API coverage:

- list contacts
- read a single contact
- create a contact
- update a contact
- delete a contact

Even if all endpoints are not consumed immediately by the UI,
the specification should account for them.

## Non-Functional Requirements

- Type-safe client and server code
- Clear separation between UI, API, and data access logic
- Readable code over clever abstractions
- Easy for a reviewer to understand in under 10 minutes
- Small enough to be implemented incrementally during interview follow-up work

## Open Questions / Deferred Scope

These items are intentionally deferred and should not block
initial implementation:

- exact allowed values for `lastStatus`
- modal layout and UX details
- validation rules beyond basic sanity checks
- sorting and filtering behavior
- pagination
- audit history
- multi-debt or transaction history model
- final README screenshots until the finished product is ready

## API Design Direction

Base resource: `/api/contacts`

Suggested endpoints:

- `GET /api/contacts`
- `GET /api/contacts/:id`
- `POST /api/contacts`
- `PUT /api/contacts/:id`
- `DELETE /api/contacts/:id`

### Response shape rule

All API responses must return JSON objects. The API should never return
a bare array, primitive value, or direct resource value.

Intended response shapes:

- list contacts:
  - `{ "contacts": Contact[] }`
- get single contact:
  - `{ "contact": Contact }`
- delete contact:
  - `{ "id": string }`
- error response:
  - `{ "error": string }`

### Example single-contact response payload

```json
{
  "contact": {
    "id": "c_123",
    "firstName": "Jane",
    "lastName": "Doe",
    "balance": -125.5,
    "lastStatus": "Left voicemail",
    "notes": "Requested callback next week.",
    "createdAt": "2026-03-07T18:00:00.000Z",
    "updatedAt": "2026-03-07T18:00:00.000Z"
  }
}
```

## SQL Design Direction

Suggested initial table:

### `contacts`

Columns:

- `id` – unique primary key
- `first_name`
- `last_name`
- `balance`
- `last_status`
- `notes`
- `created_at`
- `updated_at`

### Suggested SQL types

- `id`: UUID or text primary key
- `first_name`: text not null
- `last_name`: text not null
- `balance`: numeric(12, 2) not null default 0.00
- `last_status`: text not null default ''
- `notes`: text not null default ''
- `created_at`: timestamp not null
- `updated_at`: timestamp not null

## JIRA-Style Ticket Plan

Each ticket in this section is intentionally independent. When executing
tickets with an automated coding agents, treat each ticket as a
separate task and complete them strictly in order unless the spec
explicitly states otherwise.

---

### CDT-1 — Initialize project structure

#### Summary

Set up the repository with separate client and server application
structure suitable for a small React + TypeScript + REST API sample.

#### Description

Create the initial project scaffold so implementation can proceed
incrementally. The structure should support a Vite React client,
a TypeScript REST API server, and a shared place for SQL artifacts.

#### Acceptance Criteria

- Repository has a clear root structure
- Client app is scaffolded with Vite + React + TypeScript
- Server app is scaffolded with TypeScript support
- A `sql/` directory exists for schema and queries
- Scripts exist for starting client and server during development

#### Notes

- Keep dependencies minimal
- Prefer readability over clever workspace setup

---

### CDT-2 — Define SQL schema for contacts

#### Summary

Create the initial SQL schema for the contact debt tracker.

#### Description

Define the `contacts` table with a unique ID per row and fields
necessary to support the initial UI and API requirements.

#### Acceptance Criteria

- `sql/schema.sql` exists
- A `contacts` table is defined
- `id` uses `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- The schema supports database-generated IDs
- `first_name` and `last_name` are required
- `balance` uses a decimal type with 2 digits after the decimal point
- `created_at` and `updated_at` are included
- `notes` and `last_status` are included
- The local development database user is `contact_ledger_user`
- The local development password for that user is `contact_ledger_dev`

#### Notes

- Use a signed numeric type for `balance`
- Default `balance` to `0.00`

---

### CDT-3 — Add database lifecycle scripts

#### Summary

Add developer scripts for dropping, initializing, and seeding the database.

#### Description

Provide simple developer tooling to manage the database lifecycle during local
development. These scripts should allow quickly resetting the database and
populating it with deterministic sample data.

The database name should be `contact_ledger` and the application user should be
`contact_ledger_user` with password `contact_ledger_dev`.

#### Acceptance Criteria

- Database tooling scripts exist and are runnable from `package.json`
- Scripts include:
  - `db:drop`
  - `db:init`
  - `db:seed`
  - `db:reset`
  - `db:cli`
- `db:drop`:
  - drops the database if it exists
  - drops the application database user if it exists
  - does not fail if the database does not exist
- `db:init`:
  - creates the database `contact_ledger`
  - creates the user `contact_ledger_user` with password `contact_ledger_dev`
  - grants appropriate privileges
  - applies `sql/schema.sql`
  - ensures schema objects are owned by `contact_ledger_user`
- `db:seed`:
  - inserts deterministic sample contact records
  - includes debt, credit, and zero balances
  - includes sample notes and statuses
- `db:cli` connects to `contact_ledger` as `contact_ledger_user`
- `db:reset` runs `db:drop`, `db:init`, and `db:seed` in sequence

#### Notes

- Prefer simple SQL scripts under `sql/`
- Avoid introducing heavy migration frameworks

---

### CDT-4 — Define shared domain types

#### Summary

Create shared TypeScript types for contacts and API payloads.

#### Description

Define the core TypeScript interfaces and request/response payload types used by
both the client and server for contacts.

These types should represent the canonical shape of a contact record and the
payloads used for create and update operations.

Shared domain and API types should live in `shared/types`.
Both the server and client should import shared types from that module.

#### Acceptance Criteria

- A shared `Contact` type exists with all required fields
- Types exist for create and update contact payloads
- Types exist for API response shapes where useful
- API response types model object-wrapped JSON responses
- Shared type definitions live under `shared/types`
- Both server and client import shared types from `shared/types`
- `@shared/*` resolves to `../shared/*` in both app `tsconfig.json` files
- Both app `tsconfig.json` files include: `["src", "../shared"]`
- Naming is consistent across client and server
- Types avoid `any`
- `balance` is modeled as a `number` in TypeScript

#### Notes

- Keep the initial type surface small
- Prefer explicit types at module boundaries
- Do not introduce ORM-specific generated types

---

### CDT-5 — Implement contacts REST API

#### Summary

Build the initial REST API for contacts.

#### Description

Create REST endpoints for listing, reading, creating,
updating, and deleting contacts.

#### Acceptance Criteria

- `GET /api/contacts` returns all contacts
- `GET /api/contacts/:id` returns one contact by ID
- `POST /api/contacts` creates a contact
- `PUT /api/contacts/:id` updates a contact
- `DELETE /api/contacts/:id` deletes a contact
- API responses use JSON objects (not bare arrays/primitives/resources)
- Invalid IDs return appropriate error responses

#### Notes

- Validation can be basic for the first pass
- Keep handler logic separate from raw SQL where practical

---

### CDT-6 — Add server-side data access layer

#### Summary

Implement SQL-backed repository/data access logic for contacts.

#### Description

Create a small data access layer that encapsulates SQL operations
for contacts and is used by the REST API handlers.

#### Acceptance Criteria

- Data access functions exist for list/get/create/update/delete
- SQL logic is not embedded directly in route definitions
- Updated rows return the persisted record when appropriate
- Repository code is readable and focused

#### Notes

- This can be lightweight; no need for a heavy ORM requirement unless desired

---

### CDT-7 — Seed sample contact data

#### Summary

Provide initial sample data for local development and demo use.

#### Description

Create a small set of realistic sample contacts showing debt,
credit, and neutral balances.

#### Acceptance Criteria

- Seed data includes at least 5 contacts
- At least one contact has negative balance
- At least one contact has positive balance
- At least one contact has zero balance
- Sample notes and statuses are present

#### Notes

- Keep sample data generic and professional

---

### CDT-8 — Render contact table in the client

#### Summary

Build the initial table UI for displaying contacts.

#### Description

Create a client view that fetches contacts from the REST API
and renders them in a table.

#### Acceptance Criteria

- Client fetches contacts from `GET /api/contacts`
- Table renders one row per contact
- Each row shows full name
- Each row shows formatted balance with 2 decimal places
- Each row shows last status
- Loading and empty states are handled

#### Notes

- Full name should be derived from first and last name
  in the UI or a view model helper

---

### CDT-9 — Format balances consistently

#### Summary

Implement consistent display formatting for balances.

#### Description

Ensure all monetary values are rendered with exactly two decimal
places and preserve their sign.

#### Acceptance Criteria

- Negative values display as negative amounts
- Positive values display as positive amounts
- Zero displays as `0.00` or equivalent agreed format
- Formatting logic is centralized in a utility function

#### Notes

- Avoid duplicating formatting logic across components

---

### CDT-10 — Add row click handling and modal placeholder

#### Summary

Wire up table row selection and a modal placeholder for future editing.

#### Description

Clicking a contact row should open a placeholder modal or panel
that clearly indicates editing details are still to be implemented.

#### Acceptance Criteria

- Clicking a row captures the selected contact
- Placeholder modal or dialog appears
- Selected contact context is available to the placeholder
- Modal can be closed
- TODO marker is visible for future detailed modal implementation

#### Notes

- Keep the modal minimal for now
- Do not overbuild edit behavior yet

---

### CDT-11 — Add basic create/update validation

#### Summary

Add baseline API validation for contact create and update operations.

#### Description

Ensure obviously invalid data is rejected before persistence.

#### Acceptance Criteria

- Empty first name is rejected
- Empty last name is rejected
- Non-numeric balance is rejected
- Notes defaults safely when omitted if allowed
- API returns readable validation errors

#### Notes

- Keep validation intentionally lightweight at this stage

---

### CDT-12 — Add README and run instructions

#### Summary

Document how to run and review the project.

#### Description

Write a concise README that explains the project purpose,
structure, and local setup steps.

#### Acceptance Criteria

- README explains the project goal
- README includes local setup steps
- README identifies the main tech choices
- README briefly explains deferred modal functionality

#### Notes

- Keep the README concise and reviewer-friendly

---

### CDT-13 — Replace modal placeholder with structured view mode

#### Summary

Replace the current placeholder modal with a structured contact modal that
supports a real view mode.

#### Description

Refactor the current placeholder modal into a reusable `ContactModal`
component with an explicit modal mode model.

The initial implementation should focus on a `view` mode that displays the
selected contact in a review-friendly layout and prepares the component for
future create, edit, and delete flows.

#### Acceptance Criteria

- The modal is implemented as a dedicated `ContactModal` component
- The modal supports an explicit mode concept
- A `view` mode displays the selected contact details
- `view` mode uses a dedicated `Close` action
- `view` mode includes first name, last name, balance, last status, and notes
- The modal can still be closed by the existing close interactions
- Existing row-click behavior continues to open the modal
- The implementation prepares the modal for future create, edit, and delete
  flows without overbuilding them yet

#### Notes

- Keep the initial modal implementation simple
- Do not implement create, edit, or delete behavior in this ticket
- Favor a mode-driven design over separate modal components for each action
- Reserve the generic `Close` action for `view` mode

---

### CDT-14 — Add create contact flow in the modal

#### Summary

Add the ability to create a new contact from the client UI using the modal.

#### Description

Introduce a create flow that is launched from a dedicated create CTA,
opens the modal in `create` mode, presents a contact form, submits to the
REST API, and updates client state after a successful create.

#### Acceptance Criteria

- The UI includes a dedicated create CTA for opening the modal in
  `create` mode
- `create` mode displays a form for first name, last name, balance,
  last status, and notes
- Submitting the form calls `POST /api/contacts`
- Successful create updates the rendered contact list without requiring a full
  page reload
- Validation or API errors are shown in a readable way
- `create` mode includes a primary `Create` action and a
  `Cancel` action
- `create` mode does not render an additional generic `Close`
  action
- The modal can be cancelled and closed without creating a contact

#### Notes

- Keep the form simple and reviewer-friendly
- Reuse the modal component rather than introducing a separate create modal
- Do not use existing contact rows as the trigger for create mode
- Use `Cancel` rather than a generic `Close` action in
  non-view modes

---

### CDT-15 — Add edit contact flow in the modal

#### Summary

Add the ability to edit an existing contact from a direct row action
using the modal.

#### Description

Add a direct edit action to each contact row in the table.

The edit action should open the shared contact modal in `edit` mode for the
selected contact, allow field updates, submit to the REST API, and update
client state after a successful save.

#### Acceptance Criteria

- The contact table provides a direct edit action for each row
- Clicking the edit action must not trigger the row click view behavior
- Triggering edit opens the shared modal in `edit` mode for that contact
- `edit` mode displays an editable form for first name, last name, balance,
  last status, and notes
- Submitting the form calls `PUT /api/contacts/:id`
- Successful edit updates the rendered contact list without requiring a full
  page reload
- Validation or API errors are shown in a readable way
- `edit` mode includes a primary `Save` action and a
  `Cancel` action
- `edit` mode does not render an additional generic `Close`
  action
- Cancelling edit mode returns to a sensible non-edit state without saving

#### Notes

- Reuse the same modal component and shared form structure where practical
- Keep the implementation focused on one-contact editing only
- Do not require entering `view` mode before starting edit

---

### CDT-16 — Add delete confirmation flow in the modal

#### Summary

Add the ability to delete an existing contact from a direct row action
using a modal confirmation step.

#### Description

Add a direct delete action to each contact row in the table.

The delete action should open the shared contact modal in a dedicated
`deleteConfirm` mode for the selected contact, with a clear confirmation
step before the delete request is sent.

#### Acceptance Criteria

- The contact table provides a direct delete action for each row
- Clicking the delete action must not trigger the row click view behavior
- Triggering delete opens the shared modal in `deleteConfirm` mode for the
  selected contact
- Delete remains modal-based and visually distinct from other actions
- Confirming delete calls `DELETE /api/contacts/:id`
- Successful delete removes the contact from the rendered list without
  requiring a full page reload
- The delete flow can be cancelled safely
- `deleteConfirm` mode includes a primary `Delete` action and
  a `Cancel` action
- `deleteConfirm` mode does not render an additional generic
  `Close` action
- Cancelling delete returns to a sensible non-destructive state
- The modal closes or returns to a sensible state after successful deletion

#### Notes

- Keep destructive behavior visually clear
- Prefer a dedicated delete confirmation mode over an immediate delete action
- Do not require entering `view` mode before starting delete
- Use `Cancel` rather than a generic `Close` action in
  non-view modes

---

### CDT-17 — Add basic tests for critical utilities and API behavior

#### Summary

Add a minimal test layer for the highest-value logic.

#### Description

Create a small set of tests that verify core formatting and/or API behavior.

#### Acceptance Criteria

- At least one utility test exists for balance formatting
- At least one API test exists for contacts listing or creation
- Tests are easy to run locally

#### Notes

- This is intentionally small and should not turn into a full test suite

---

### CDT-99 — Add final README screenshots

#### Summary

Add final UI screenshots to the repository and reference them from the README.

#### Description

Capture screenshots only after the product is functionally complete and the UI
is in its final review-ready state.

The screenshots will be provided as `docs/*.png` files.

#### Acceptance Criteria

- Final screenshots are added under `docs/`
- Screenshot files use `.png`
- The README references the final screenshots
- Screenshots reflect the finished product rather than an intermediate state

#### Notes

- Do not add screenshots before the product is complete
- Keep screenshot count small and reviewer-friendly

## Recommended Implementation Order

1. CDT-1 — Initialize project structure
2. CDT-2 — Define SQL schema for contacts
3. CDT-3 — Add database lifecycle scripts
4. CDT-4 — Define shared domain types
5. CDT-5 — Implement contacts REST API
6. CDT-6 — Add server-side data access layer
7. CDT-7 — Seed sample contact data
8. CDT-8 — Render contact table in the client
9. CDT-9 — Format balances consistently
10. CDT-10 — Add row click handling and modal placeholder
11. CDT-11 — Add basic create/update validation
12. CDT-12 — Add README and run instructions
13. CDT-13 — Replace modal placeholder with structured view mode
14. CDT-14 — Add create contact flow in the modal
15. CDT-15 — Add edit contact flow in the modal
16. CDT-16 — Add delete confirmation flow in the modal
17. CDT-50 — Add basic tests for critical utilities and API behavior
18. CDT-99 — Add final README screenshots

## Working Agreement for Incremental Implementation

Ticket Boundary Rule: The ticket plan is intentionally granular.
Implement only the current ticket and avoid advancing into future
tickets unless doing so is strictly necessary to complete the
current ticket cleanly.

Minimal Change Rule: Prefer the smallest change set that satisfies
the current ticket’s acceptance criteria. Avoid speculative
refactoring, additional features, or structural changes not
required by the ticket.

When implementing tickets:

- do one ticket at a time
- keep each ticket small and reviewable
- prefer explicit typing
- avoid unnecessary abstractions
- use braces for all conditionals
- keep business logic out of presentation components where practical
- preserve a clean separation between client, server, and SQL artifacts
- do not implement future tickets unless absolutely required to complete the
  current ticket cleanly
