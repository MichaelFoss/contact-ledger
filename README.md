# Contact Ledger

## Project Goal

Contact Ledger is a small, reviewer-friendly sample application that showcases
React + TypeScript + SQL + REST API design decisions in a compact codebase.

The repository includes automated tests, a reproducible local setup, and screenshots
of the primary UI flows.

## Features

- View a list of contacts and their balances
- Create new contacts using a modal form
- Edit existing contacts
- Delete contacts with confirmation
- Simple REST API with object-wrapped responses
- Shared TypeScript contracts between client and server

## Tech Choices

- Client: Vite, React, TypeScript
- Server: Node.js, Express, TypeScript
- Data: PostgreSQL with raw SQL scripts
- Shared contracts: TypeScript types in `shared/types`

## Repository Structure

```text
contact-ledger/
  client/
  server/
  shared/
  sql/
```

## Prerequisites

- Node.js and Yarn
- Local PostgreSQL
- Privileges to create/drop:
  - database `contact_ledger`
  - role `contact_ledger_user`

## Local Setup

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Reset and seed the database:

   ```bash
   yarn db:reset
   ```

## Run Locally

1. Start server (terminal A):

   ```bash
   yarn dev:server
   ```

2. Start client (terminal B):

   ```bash
   yarn dev:client
   ```

3. Optional production-like run:

   ```bash
   yarn build:server && yarn build:client
   yarn start:server
   yarn start:client
   ```

## Quick Verification

- Health check:

  ```bash
  curl http://localhost:4000/health
  ```

- Contacts list (object-wrapped response):

  ```bash
  curl http://localhost:4000/api/contacts
  ```

  Expected shape:

  ```json
  { "contacts": [ ... ] }
  ```

## API Endpoints

| Method | Endpoint            | Description                |
| ------ | ------------------- | -------------------------- |
| GET    | `/api/contacts`     | Retrieve all contacts      |
| POST   | `/api/contacts`     | Create a new contact       |
| PUT    | `/api/contacts/:id` | Update an existing contact |
| DELETE | `/api/contacts/:id` | Delete a contact           |
| GET    | `/health`           | Health check endpoint      |

## Current Scope Notes

- Intentionally small, non-production sample project.
- No authentication/authorization.
- No background jobs or external service integrations.

## Screenshots

Below are example UI states from the running application.

### Contact Table

![Contact table view](docs/contact-table.png)

### Delete Confirmation

![Delete confirmation modal](docs/contact-delete-confirm.png)
