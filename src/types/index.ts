export type Role = 'superadmin' | 'user' | 'pic';

export interface Employee {
  id: string;
  nip: string;
  name: string;
  email?: string;
  jobTitle?: string;
  certification?: {
    validFrom?: string;
    validUntil?: string;
    status?: 'ACTIVE'|'DUE'|'EXPIRED'|'PENDING';
    fileUrl?: string;
  } | null;
}
