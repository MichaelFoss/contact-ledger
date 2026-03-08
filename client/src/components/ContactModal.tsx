import { useEffect, useState, type FormEvent } from 'react';
import type {
  Contact,
  CreateContactPayload,
  UpdateContactPayload,
} from '../../../shared/types';
import { formatBalance } from '../utils/formatBalance';

export type ContactModalMode = 'view' | 'create' | 'edit' | 'deleteConfirm';

interface ContactModalProps {
  mode: ContactModalMode;
  contact?: Contact;
  onCreate: (payload: CreateContactPayload) => Promise<void>;
  onUpdate: (contactId: string, payload: UpdateContactPayload) => Promise<void>;
  onDelete: (contactId: string) => Promise<void>;
  onCancelEdit: () => void;
  onCancelDelete: () => void;
  onClose: () => void;
}

export function ContactModal(props: ContactModalProps): JSX.Element {
  const {
    mode,
    contact,
    onCreate,
    onUpdate,
    onDelete,
    onCancelEdit,
    onCancelDelete,
    onClose,
  } = props;
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [balance, setBalance] = useState<string>('0.00');
  const [lastStatus, setLastStatus] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    if (mode === 'create') {
      setFirstName('');
      setLastName('');
      setBalance('0.00');
      setLastStatus('');
      setNotes('');
      setFormError(null);
      setIsSubmitting(false);
    }
    if (mode === 'edit' && contact) {
      setFirstName(contact.firstName);
      setLastName(contact.lastName);
      setBalance(formatBalance(contact.balance));
      setLastStatus(contact.lastStatus);
      setNotes(contact.notes);
      setFormError(null);
      setIsSubmitting(false);
    }
    if (mode === 'deleteConfirm') {
      setDeleteError(null);
      setIsDeleting(false);
    }
  }, [contact, mode]);

  async function handleCreateSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setFormError(null);

    if (firstName.trim().length === 0 || lastName.trim().length === 0) {
      setFormError('First name and last name are required.');
      return;
    }

    const parsedBalance = Number(balance);
    if (!Number.isFinite(parsedBalance)) {
      setFormError('Balance must be a valid number.');
      return;
    }

    setIsSubmitting(true);

    try {
      await onCreate({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        balance: parsedBalance,
        lastStatus: lastStatus.trim(),
        notes: notes.trim(),
      });
    } catch (createError) {
      setFormError((createError as Error).message);
      setIsSubmitting(false);
    }
  }

  async function handleEditSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setFormError(null);

    if (!contact) {
      setFormError('Missing contact to edit.');
      return;
    }

    if (firstName.trim().length === 0 || lastName.trim().length === 0) {
      setFormError('First name and last name are required.');
      return;
    }

    const parsedBalance = Number(balance);
    if (!Number.isFinite(parsedBalance)) {
      setFormError('Balance must be a valid number.');
      return;
    }

    setIsSubmitting(true);

    try {
      await onUpdate(contact.id, {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        balance: parsedBalance,
        lastStatus: lastStatus.trim(),
        notes: notes.trim(),
      });
    } catch (editError) {
      setFormError((editError as Error).message);
      setIsSubmitting(false);
    }
  }

  async function handleDeleteConfirm(): Promise<void> {
    if (!contact) {
      setDeleteError('Missing contact to delete.');
      return;
    }

    setDeleteError(null);
    setIsDeleting(true);

    try {
      await onDelete(contact.id);
    } catch (deleteRequestError) {
      setDeleteError((deleteRequestError as Error).message);
      setIsDeleting(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        {mode === 'view' && contact ? (
          <>
            <h2>Contact Details</h2>
            <p>
              <strong>First Name:</strong> {contact.firstName}
            </p>
            <p>
              <strong>Last Name:</strong> {contact.lastName}
            </p>
            <p>
              <strong>Balance:</strong> {formatBalance(contact.balance)}
            </p>
            <p>
              <strong>Last Status:</strong> {contact.lastStatus}
            </p>
            <p>
              <strong>Notes:</strong> {contact.notes}
            </p>
            <p>TODO: Add delete flow in a future ticket.</p>
          </>
        ) : mode === 'create' ? (
          <>
            <h2>Create Contact</h2>
            <form onSubmit={handleCreateSubmit}>
              <p>
                <label htmlFor="firstName">First Name</label>
                <br />
                <input
                  id="firstName"
                  type="text"
                  value={firstName}
                  onChange={(event) => {
                    setFirstName(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="lastName">Last Name</label>
                <br />
                <input
                  id="lastName"
                  type="text"
                  value={lastName}
                  onChange={(event) => {
                    setLastName(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="balance">Balance</label>
                <br />
                <input
                  id="balance"
                  type="number"
                  step="0.01"
                  value={balance}
                  onChange={(event) => {
                    setBalance(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="lastStatus">Last Status</label>
                <br />
                <input
                  id="lastStatus"
                  type="text"
                  value={lastStatus}
                  onChange={(event) => {
                    setLastStatus(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="notes">Notes</label>
                <br />
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(event) => {
                    setNotes(event.target.value);
                  }}
                />
              </p>
              {formError && <p>Error: {formError}</p>}
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create'}
              </button>
              <button type="button" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </button>
            </form>
          </>
        ) : mode === 'edit' && contact ? (
          <>
            <h2>Edit Contact</h2>
            <form onSubmit={handleEditSubmit}>
              <p>
                <label htmlFor="firstName">First Name</label>
                <br />
                <input
                  id="firstName"
                  type="text"
                  value={firstName}
                  onChange={(event) => {
                    setFirstName(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="lastName">Last Name</label>
                <br />
                <input
                  id="lastName"
                  type="text"
                  value={lastName}
                  onChange={(event) => {
                    setLastName(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="balance">Balance</label>
                <br />
                <input
                  id="balance"
                  type="number"
                  step="0.01"
                  value={balance}
                  onChange={(event) => {
                    setBalance(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="lastStatus">Last Status</label>
                <br />
                <input
                  id="lastStatus"
                  type="text"
                  value={lastStatus}
                  onChange={(event) => {
                    setLastStatus(event.target.value);
                  }}
                />
              </p>
              <p>
                <label htmlFor="notes">Notes</label>
                <br />
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(event) => {
                    setNotes(event.target.value);
                  }}
                />
              </p>
              {formError && <p>Error: {formError}</p>}
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={onCancelEdit}
                disabled={isSubmitting}
              >
                Cancel
              </button>
            </form>
          </>
        ) : mode === 'deleteConfirm' && contact ? (
          <>
            <h2>Delete Contact</h2>
            <p>
              Are you sure you want to delete{' '}
              <strong>{`${contact.firstName} ${contact.lastName}`}</strong>?
            </p>
            <p>
              <strong>This action is permanent and cannot be undone.</strong>
            </p>
            {deleteError && <p>Error: {deleteError}</p>}
            <button
              type="button"
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
            <button
              type="button"
              onClick={onCancelDelete}
              disabled={isDeleting}
            >
              Cancel
            </button>
          </>
        ) : (
          <p>TODO: This modal mode is not implemented yet.</p>
        )}

        {mode === 'view' && (
          <button type="button" onClick={onClose}>
            Close
          </button>
        )}
      </section>
    </div>
  );
}
