
import { DocumentRecord, Client, ActivityLog } from '../types';

export const MOCK_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'INV-20231024-001',
    type: 'Invoice',
    client: 'Acme Corp',
    amount: 12500,
    status: 'Paid',
    date: '2023-10-24',
    createdAt: '2023-10-24T10:00:00Z',
    items: [{ id: '1', description: 'Product Design', quantity: 1, price: 12500 }]
  },
  {
    id: 'QUO-20231025-042',
    type: 'Quotation',
    client: 'Stark Industries',
    amount: 50000,
    status: 'Pending',
    date: '2023-10-25',
    createdAt: '2023-10-25T11:30:00Z',
    items: [{ id: '1', description: 'Web Platform Revamp', quantity: 1, price: 50000 }]
  },
  {
    id: 'PRO-20231026-009',
    type: 'Proposal',
    client: 'Wayne Ent.',
    amount: 7500,
    status: 'Draft',
    date: '2023-10-26',
    createdAt: '2023-10-26T14:15:00Z',
    items: [{ id: '1', description: 'Brand Identity', quantity: 1, price: 7500 }]
  }
];

export const MOCK_CLIENTS: Client[] = [
  { id: 'c1', name: 'Acme Corp', email: 'billing@acme.com', address: '123 Acme Way, NY' },
  { id: 'c2', name: 'Stark Industries', email: 'tony@stark.com', address: 'Malibu Point, CA' },
  { id: 'c3', name: 'Wayne Ent.', email: 'bruce@wayne.com', address: 'Gotham City' }
];

export const MOCK_LOGS: ActivityLog[] = [
  { id: 'l1', timestamp: new Date().toISOString(), action: 'LOGIN', details: 'User logged into system', user: 'Admin' },
  { id: 'l2', timestamp: new Date().toISOString(), action: 'CREATE_DOC', details: 'Created INV-20231024-001', user: 'Admin' }
];
