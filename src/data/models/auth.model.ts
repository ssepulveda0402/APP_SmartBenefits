import type { CompanyId } from './company.model';

export interface User {
  id: string;
  username: string;
  fullName: string;
  position: string;
  email: string;
  companyId: CompanyId;
  employeeCode: string;
  avatarInitials: string;
}

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: string;
}

export interface PolicyPeriod {
  policyNumber: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'expiring' | 'expired';
  renewalDate?: string;
  contractingEntity: string;
  insurer: string;
  coverageType: string;
  daysRemaining: number;
}
