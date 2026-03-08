import { pool } from '../db/pool';
import type {
  Contact,
  CreateContactPayload,
  UpdateContactPayload,
} from '@shared/types';

interface ContactRow {
  id: string;
  first_name: string;
  last_name: string;
  balance: string;
  last_status: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

function toContact(row: ContactRow): Contact {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    balance: Number(row.balance),
    lastStatus: row.last_status,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

const baseSelect = `
  SELECT
    id,
    first_name,
    last_name,
    balance,
    last_status,
    notes,
    created_at,
    updated_at
  FROM contacts
`;

export async function listContacts(): Promise<Contact[]> {
  const result = await pool.query<ContactRow>(
    `${baseSelect} ORDER BY created_at DESC`,
  );
  return result.rows.map(toContact);
}

export async function getContactById(id: string): Promise<Contact | null> {
  const result = await pool.query<ContactRow>(`${baseSelect} WHERE id = $1`, [
    id,
  ]);
  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return toContact(row);
}

export async function createContact(
  payload: CreateContactPayload,
): Promise<Contact> {
  const result = await pool.query<ContactRow>(
    `
      INSERT INTO contacts (
        first_name,
        last_name,
        balance,
        last_status,
        notes
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING
        id,
        first_name,
        last_name,
        balance,
        last_status,
        notes,
        created_at,
        updated_at
    `,
    [
      payload.firstName,
      payload.lastName,
      payload.balance,
      payload.lastStatus ?? '',
      payload.notes ?? '',
    ],
  );

  return toContact(result.rows[0]);
}

export async function updateContact(
  id: string,
  payload: UpdateContactPayload,
): Promise<Contact | null> {
  const setClauses: string[] = [];
  const values: Array<string | number> = [];

  if (payload.firstName !== undefined) {
    values.push(payload.firstName);
    setClauses.push(`first_name = $${values.length}`);
  }

  if (payload.lastName !== undefined) {
    values.push(payload.lastName);
    setClauses.push(`last_name = $${values.length}`);
  }

  if (payload.balance !== undefined) {
    values.push(payload.balance);
    setClauses.push(`balance = $${values.length}`);
  }

  if (payload.lastStatus !== undefined) {
    values.push(payload.lastStatus);
    setClauses.push(`last_status = $${values.length}`);
  }

  if (payload.notes !== undefined) {
    values.push(payload.notes);
    setClauses.push(`notes = $${values.length}`);
  }

  if (setClauses.length === 0) {
    return getContactById(id);
  }

  values.push(id);
  const idParam = `$${values.length}`;

  const result = await pool.query<ContactRow>(
    `
      UPDATE contacts
      SET
        ${setClauses.join(', ')},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${idParam}
      RETURNING
        id,
        first_name,
        last_name,
        balance,
        last_status,
        notes,
        created_at,
        updated_at
    `,
    values,
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return toContact(row);
}

export async function deleteContact(id: string): Promise<boolean> {
  const result = await pool.query('DELETE FROM contacts WHERE id = $1', [id]);
  return result.rowCount !== null && result.rowCount > 0;
}
