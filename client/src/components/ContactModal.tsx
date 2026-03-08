import type { Contact } from '../../../shared/types';
import { formatBalance } from '../utils/formatBalance';

export type ContactModalMode = 'view' | 'create' | 'edit' | 'deleteConfirm';

interface ContactModalProps {
  mode: ContactModalMode;
  contact: Contact;
  onClose: () => void;
}

export function ContactModal(props: ContactModalProps): JSX.Element {
  const { mode, contact, onClose } = props;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        {mode === 'view' ? (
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
            <p>TODO: Add create, edit, and delete flows in future tickets.</p>
          </>
        ) : (
          <p>TODO: This modal mode is not implemented yet.</p>
        )}

        <button type="button" onClick={onClose}>
          Close
        </button>
      </section>
    </div>
  );
}
