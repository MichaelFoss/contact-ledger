import type { Contact } from '../../../shared/types';
import { formatBalance } from '../utils/formatBalance';

interface ContactPlaceholderModalProps {
  contact: Contact;
  onClose: () => void;
}

export function ContactPlaceholderModal(
  props: ContactPlaceholderModalProps,
): JSX.Element {
  const { contact, onClose } = props;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <h2>{`${contact.firstName} ${contact.lastName}`}</h2>
        <p>Balance: {formatBalance(contact.balance)}</p>
        <p>Last status: {contact.lastStatus}</p>
        <p>TODO: Implement detailed edit form in a future ticket.</p>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </section>
    </div>
  );
}
