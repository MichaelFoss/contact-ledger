import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Contact } from '@shared/types';

vi.mock('../repositories/contactRepository', () => {
  return {
    createContact: vi.fn(),
    deleteContact: vi.fn(),
    getContactById: vi.fn(),
    listContacts: vi.fn(),
    updateContact: vi.fn(),
  };
});

import { app } from '../app';
import { listContacts } from '../repositories/contactRepository';

describe('GET /api/contacts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns object-wrapped contacts array', async () => {
    const contacts: Contact[] = [
      {
        id: '11111111-1111-4111-8111-111111111111',
        firstName: 'Jane',
        lastName: 'Doe',
        balance: -25.5,
        lastStatus: 'Called',
        notes: 'Follow up next week',
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ];

    vi.mocked(listContacts).mockResolvedValue(contacts);

    const response = await request(app).get('/api/contacts');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.contacts)).toBe(true);
    expect(response.body).toEqual({ contacts });
  });
});
