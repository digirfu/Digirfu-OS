
export type DocType = 'Proposal' | 'Quotation' | 'Invoice' | 'Letterhead';

export interface DocumentRecord {
  id: string;
  type: DocType;
  client: string;
  clientEmail?: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Paid' | 'Draft' | 'Sent';
  date: string;
  dueDate?: string;
  validUntil?: string;
  driveLink?: string;
  items: LineItem[];
  notes?: string;
  createdAt: string;
  
  // New fields from the image
  businessName?: string;
  geographicArea?: string;
  mobileNo?: string;
  email?: string;
  instagram?: string;
  
  clientName?: string;
  clientAddress?: string;
  clientPhone?: string;
  clientLocation?: string;
  
  deliveryTime?: string;
  projectStart?: string;
  paymentTerms?: string[];
  
  bankName?: string;
  accountName?: string;
  accountNumber?: string;
  ifscCode?: string;
  panNumber?: string;
  gpayNumber?: string;
  upiId?: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
  isOptional?: boolean;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  address: string;
  phone?: string;
  location?: string;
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
