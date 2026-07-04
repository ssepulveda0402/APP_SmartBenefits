import { MOCK_CREDENTIALS, MOCK_POLICY_PERIODS } from '../mock/auth.mock';
import { COMPANIES } from '../../core/config/companies.config';
import type { AuthSession, PolicyPeriod } from '../models/auth.model';
import type { Company } from '../models/company.model';

interface LoginResult {
  session: AuthSession;
  company: Company;
  policies: PolicyPeriod[];
}

const simulateNetworkDelay = (ms = 1200): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  async login(username: string, password: string): Promise<LoginResult> {
    await simulateNetworkDelay();

    const credential = MOCK_CREDENTIALS[username.trim().toLowerCase()];

    if (!credential) {
      throw new Error('Usuario no encontrado. Verifique sus credenciales.');
    }

    if (credential.password !== password) {
      throw new Error('Contraseña incorrecta. Intente nuevamente.');
    }

    const { session } = credential;
    const company = COMPANIES[session.user.companyId];
    const policies = MOCK_POLICY_PERIODS[session.user.id] ?? [];

    return { session, company, policies };
  },

  async logout(): Promise<void> {
    await simulateNetworkDelay(400);
  },
};
