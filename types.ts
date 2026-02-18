
export type DocType = 'Proposal' | 'Quotation' | 'Invoice' | 'Letterhead';

export interface DocumentRecord {
  id: string;
  type: DocType;
  client: string;
  clientEmail?: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Paid' | 'Draft' | 'Sent';
  date: string;
  driveLink?: string;
  items: LineItem[];
  notes?: string;
  createdAt: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  address: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  details: string;
  user: string;
}

export interface AppState {
  documents: DocumentRecord[];
  clients: Client[];
  logs: ActivityLog[];
  isLoading: boolean;
  isAuthenticated: boolean;
  user: any | null;
}
