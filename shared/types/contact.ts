export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  balance: number;
  lastStatus: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateContactPayload {
  firstName: string;
  lastName: string;
  balance: number;
  lastStatus?: string;
  notes?: string;
}

export interface UpdateContactPayload {
  firstName?: string;
  lastName?: string;
  balance?: number;
  lastStatus?: string;
  notes?: string;
}

export interface ContactResponse {
  contact: Contact;
}

export interface ContactsResponse {
  contacts: Contact[];
}

export interface DeleteContactResponse {
  id: string;
}

export interface ErrorResponse {
  error: string;
}
