import type { AuthSession, PolicyPeriod } from '../models/auth.model';

interface MockCredential {
  password: string;
  session: AuthSession;
}

export const MOCK_CREDENTIALS: Record<string, MockCredential> = {
  'cenit': {
    password: 'cenit',
    session: {
      user: {
        id: 'usr-cenit-001',
        username: 'cenit',
        fullName: 'Carlos Andrés Mendoza',
        position: 'Gerente de Operaciones',
        email: 'c.mendoza@cenit.com.co',
        companyId: 'cenit',
        employeeCode: 'CNT-2019-0047',
        avatarInitials: 'CM',
      },
      token: 'mock-token-cenit-abc123',
      expiresAt: '2024-12-31T23:59:59Z',
    },
  },
  'ocensa': {
    password: 'ocensa',
    session: {
      user: {
        id: 'usr-ocensa-001',
        username: 'ocensa',
        fullName: 'Patricia Liliana Vargas',
        position: 'Directora de Talento Humano',
        email: 'p.vargas@ocensa.com.co',
        companyId: 'ocensa',
        employeeCode: 'OCS-2017-0112',
        avatarInitials: 'PV',
      },
      token: 'mock-token-ocensa-xyz789',
      expiresAt: '2025-02-28T23:59:59Z',
    },
  },
  'roche': {
    password: 'roche',
    session: {
      user: {
        id: 'usr-roche-001',
        username: 'roche',
        fullName: 'Andrés Felipe Gómez',
        position: 'Medical Science Liaison',
        email: 'a.gomez@roche.com',
        companyId: 'roche',
        employeeCode: 'RCH-COL-2021-0389',
        avatarInitials: 'AG',
      },
      token: 'mock-token-roche-def456',
      expiresAt: '2025-05-31T23:59:59Z',
    },
  },
};

export const MOCK_POLICY_PERIODS: Record<string, PolicyPeriod[]> = {
  'usr-cenit-001': [
    {
      policyNumber: 'POL-CENIT-2025-001',
      startDate: '2025-01-01',
      endDate: '2025-12-31',
      status: 'active',
      renewalDate: '2025-11-01',
      contractingEntity: 'Cenit Transporte y Logística S.A.S',
      insurer: 'Suramericana de Seguros',
      coverageType: 'Beneficios Flexibles Empresariales',
      daysRemaining: 181,
    },
    {
      policyNumber: 'POL-CENIT-2024-001',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'expired',
      contractingEntity: 'Cenit Transporte y Logística S.A.S',
      insurer: 'Suramericana de Seguros',
      coverageType: 'Beneficios Flexibles Empresariales',
      daysRemaining: 0,
    },
  ],
  'usr-ocensa-001': [
    {
      policyNumber: 'POL-OCS-2025-007',
      startDate: '2025-03-01',
      endDate: '2026-02-28',
      status: 'active',
      renewalDate: '2026-01-15',
      contractingEntity: 'Oleoducto Central S.A.',
      insurer: 'Liberty Seguros',
      coverageType: 'Beneficios Flexibles Empresariales',
      daysRemaining: 240,
    },
    {
      policyNumber: 'POL-OCS-2024-007',
      startDate: '2024-03-01',
      endDate: '2025-02-28',
      status: 'expired',
      contractingEntity: 'Oleoducto Central S.A.',
      insurer: 'Liberty Seguros',
      coverageType: 'Beneficios Flexibles Empresariales',
      daysRemaining: 0,
    },
  ],
  'usr-roche-001': [
    {
      policyNumber: 'POL-RCH-COL-2025-015',
      startDate: '2025-06-01',
      endDate: '2026-05-31',
      status: 'active',
      renewalDate: '2026-04-01',
      contractingEntity: 'Roche S.A.S Colombia',
      insurer: 'Allianz Seguros',
      coverageType: 'Beneficios Flexibles Empresariales',
      daysRemaining: 334,
    },
    {
      policyNumber: 'POL-RCH-COL-2024-015',
      startDate: '2024-06-01',
      endDate: '2025-05-31',
      status: 'expired',
      contractingEntity: 'Roche S.A.S Colombia',
      insurer: 'Allianz Seguros',
      coverageType: 'Beneficios Flexibles Empresariales',
      daysRemaining: 0,
    },
  ],
};
