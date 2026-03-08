import { useEffect, useState } from 'react';
import type { Contact, ContactsResponse } from '../../shared/types';
import { ContactModal, type ContactModalMode } from './components/ContactModal';
import { formatBalance } from './utils/formatBalance';

interface ModalState {
  mode: ContactModalMode;
  contact: Contact;
}

export function App(): JSX.Element {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [modalState, setModalState] = useState<ModalState | null>(null);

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
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modalState && (
        <ContactModal
          mode={modalState.mode}
          contact={modalState.contact}
          onClose={() => {
            setModalState(null);
          }}
        />
      )}
    </main>
  );
}
