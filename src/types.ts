export interface ServiceBlock {
  number: string;
  name: string;
  summary: string;
  tags: string[];
  visualType: 'find' | 'catch' | 'show' | 'grow';
}

export type IndustryId =
  | 'real-estate'
  | 'contractors'
  | 'restaurants'
  | 'local-shops';

export interface IndustryItem {
  id: IndustryId;
  label: string;
  scenario: string;
  products: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface AuditFormData {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  primaryChallenge: string;
  industry: string;
  notes: string;
}

export type AuditRequestStatus = 'new' | 'contacted' | 'booked' | 'archived';

export interface AuditRequestRecord extends AuditFormData {
  id: string;
  status: AuditRequestStatus;
  createdAtMs: number | null;
}

export interface ZipTrialData {
  phone: string;
  zip: string;
}
