import { Router } from 'express';
import {
  createContact,
  deleteContact,
  getContactById,
  listContacts,
  updateContact,
} from '../repositories/contactRepository';
import type { CreateContactPayload, UpdateContactPayload } from '@shared/types';

const uuidV4Pattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isOptionalString(value: unknown): value is string | undefined {
  return value === undefined || typeof value === 'string';
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export const contactRoutes = Router();

contactRoutes.get('/', async (_req, res) => {
  try {
    const contacts = await listContacts();
    res.json({ contacts });
  } catch {
    res.status(500).json({ error: 'Failed to list contacts' });
  }
});

contactRoutes.get('/:id', async (req, res) => {
  const { id } = req.params;

  if (!uuidV4Pattern.test(id)) {
    res.status(400).json({ error: 'Invalid contact id' });
    return;
  }

  try {
    const contact = await getContactById(id);

    if (!contact) {
      res.status(404).json({ error: 'Contact not found' });
      return;
    }

    res.json({ contact });
  } catch {
    res.status(500).json({ error: 'Failed to get contact' });
  }
});

contactRoutes.post('/', async (req, res) => {
  const body = req.body as Partial<CreateContactPayload>;

  if (!isNonEmptyString(body.firstName) || !isNonEmptyString(body.lastName)) {
    res.status(400).json({ error: 'firstName and lastName are required' });
    return;
  }

  if (!isFiniteNumber(body.balance)) {
    res.status(400).json({ error: 'balance must be a number' });
    return;
  }

  if (!isOptionalString(body.lastStatus) || !isOptionalString(body.notes)) {
    res.status(400).json({ error: 'lastStatus and notes must be strings' });
    return;
  }

  try {
    const contact = await createContact({
      firstName: body.firstName,
      lastName: body.lastName,
      balance: body.balance,
      lastStatus: body.lastStatus,
      notes: body.notes,
    });

    res.status(201).json({ contact });
  } catch {
    res.status(500).json({ error: 'Failed to create contact' });
  }
});

contactRoutes.put('/:id', async (req, res) => {
  const { id } = req.params;

  if (!uuidV4Pattern.test(id)) {
    res.status(400).json({ error: 'Invalid contact id' });
    return;
  }

  const body = req.body as UpdateContactPayload;
  const hasNoFields =
    body.firstName === undefined &&
    body.lastName === undefined &&
    body.balance === undefined &&
    body.lastStatus === undefined &&
    body.notes === undefined;

  if (hasNoFields) {
    res.status(400).json({ error: 'No fields provided for update' });
    return;
  }

  if (body.firstName !== undefined && !isNonEmptyString(body.firstName)) {
    res.status(400).json({ error: 'firstName must be a non-empty string' });
    return;
  }

  if (body.lastName !== undefined && !isNonEmptyString(body.lastName)) {
    res.status(400).json({ error: 'lastName must be a non-empty string' });
    return;
  }

  if (body.balance !== undefined && !isFiniteNumber(body.balance)) {
    res.status(400).json({ error: 'balance must be a number' });
    return;
  }

  if (!isOptionalString(body.lastStatus) || !isOptionalString(body.notes)) {
    res.status(400).json({ error: 'lastStatus and notes must be strings' });
    return;
  }

  try {
    const contact = await updateContact(id, body);

    if (!contact) {
      res.status(404).json({ error: 'Contact not found' });
      return;
    }

    res.json({ contact });
  } catch {
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

contactRoutes.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!uuidV4Pattern.test(id)) {
    res.status(400).json({ error: 'Invalid contact id' });
    return;
  }

  try {
    const wasDeleted = await deleteContact(id);

    if (!wasDeleted) {
      res.status(404).json({ error: 'Contact not found' });
      return;
    }

    res.json({ id });
  } catch {
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});
