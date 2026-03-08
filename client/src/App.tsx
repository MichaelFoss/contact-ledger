import { useEffect, useState } from 'react';
import type {
  Contact,
  ContactResponse,
  ContactsResponse,
  CreateContactPayload,
  DeleteContactResponse,
  ErrorResponse,
  UpdateContactPayload,
} from '../../shared/types';
import { ContactModal, type ContactModalMode } from './components/ContactModal';
import { formatBalance } from './utils/formatBalance';

type ModalState = {
  mode: ContactModalMode;
  contact?: Contact;
};

export function App(): JSX.Element {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [modalState, setModalState] = useState<ModalState | null>(null);

  async function handleCreateContact(
    payload: CreateContactPayload,
  ): Promise<void> {
    const response = await fetch('/api/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as Partial<
      ContactResponse & ErrorResponse
    >;

    if (!response.ok) {
      const message =
        typeof data.error === 'string'
          ? data.error
          : 'Failed to create contact.';
      throw new Error(message);
    }

    const createdContact = data.contact;
    if (!createdContact || typeof createdContact.id !== 'string') {
      throw new Error('Invalid contact response.');
    }

    setContacts((previousContacts) => [...previousContacts, createdContact]);
    setModalState(null);
  }

  async function handleUpdateContact(
    contactId: string,
    payload: UpdateContactPayload,
  ): Promise<void> {
    const response = await fetch(`/api/contacts/${contactId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as Partial<
      ContactResponse & ErrorResponse
    >;

    if (!response.ok) {
      const message =
        typeof data.error === 'string'
          ? data.error
          : 'Failed to update contact.';
      throw new Error(message);
    }

    const updatedContact = data.contact;
    if (!updatedContact || typeof updatedContact.id !== 'string') {
      throw new Error('Invalid contact response.');
    }

    setContacts((previousContacts) =>
      previousContacts.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact,
      ),
    );
    setModalState(null);
  }

  async function handleDeleteContact(contactId: string): Promise<void> {
    const response = await fetch(`/api/contacts/${contactId}`, {
      method: 'DELETE',
    });

    const data = (await response.json()) as Partial<
      DeleteContactResponse & ErrorResponse
    >;

    if (!response.ok) {
      const message =
        typeof data.error === 'string'
          ? data.error
          : 'Failed to delete contact.';
      throw new Error(message);
    }

    if (typeof data.id !== 'string') {
      throw new Error('Invalid delete response.');
    }

    setContacts((previousContacts) =>
      previousContacts.filter((contact) => contact.id !== data.id),
    );
    setModalState(null);
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadContacts(): Promise<void> {
      try {
        const response = await fetch('/api/contacts', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Failed to fetch contacts');
        }

        const data = (await response.json()) as Partial<ContactsResponse>;

        if (!Array.isArray(data.contacts)) {
          throw new Error('Invalid contacts response');
        }

        setContacts(data.contacts);
      } catch (loadError) {
        if ((loadError as Error).name !== 'AbortError') {
          setError('Unable to load contacts.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadContacts();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main className="app-shell">
      <h1>Contact Ledger</h1>
      <button
        type="button"
        onClick={() => {
          setModalState({ mode: 'create' });
        }}
      >
        Create Contact
      </button>

      {isLoading && <p>Loading contacts...</p>}

      {!isLoading && error && <p>Error: {error}</p>}

      {!isLoading && !error && contacts.length === 0 && (
        <p>No contacts found.</p>
      )}

      {!isLoading && !error && contacts.length > 0 && (
        <table className="contact-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Balance</th>
              <th>Last Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr
                key={contact.id}
                className="contact-row"
                onClick={() => {
                  setModalState({ mode: 'view', contact });
                }}
              >
                <td>{`${contact.firstName} ${contact.lastName}`}</td>
                <td>{formatBalance(contact.balance)}</td>
                <td>{contact.lastStatus}</td>
                <td>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setModalState({ mode: 'edit', contact });
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setModalState({ mode: 'deleteConfirm', contact });
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modalState && (
        <ContactModal
          mode={modalState.mode}
          contact={modalState.contact}
          onCreate={handleCreateContact}
          onUpdate={handleUpdateContact}
          onDelete={handleDeleteContact}
          onCancelEdit={() => {
            setModalState(null);
          }}
          onCancelDelete={() => {
            setModalState(null);
          }}
          onClose={() => {
            setModalState(null);
          }}
        />
      )}
    </main>
  );
}
