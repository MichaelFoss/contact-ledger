// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('loads contacts and renders the table rows', async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => {
        return {
          contacts: [
            {
              id: '11111111-1111-4111-8111-111111111111',
              firstName: 'Jane',
              lastName: 'Doe',
              balance: -10,
              lastStatus: 'Left voicemail',
              notes: 'Call again',
              createdAt: '2026-01-01T00:00:00.000Z',
              updatedAt: '2026-01-01T00:00:00.000Z',
            },
          ],
        };
      },
    } as Response);

    render(<App />);

    expect(screen.getByText('Loading contacts...')).toBeInTheDocument();

    expect(await screen.findByText('Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('-10.00')).toBeInTheDocument();
    expect(screen.getByText('Left voicemail')).toBeInTheDocument();
  });
});
