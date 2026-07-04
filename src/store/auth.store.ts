import { create } from 'zustand';
import type { AuthSession, PolicyPeriod } from '../data/models/auth.model';
import type { Company } from '../data/models/company.model';

interface AuthState {
  session: AuthSession | null;
  company: Company | null;
  policyPeriods: PolicyPeriod[];
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  setSession: (session: AuthSession, company: Company, policies: PolicyPeriod[]) => void;
  clearSession: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  company: null,
  policyPeriods: [],
  isAuthenticated: false,
  isLoading: false,
  error: null,

  setSession: (session, company, policies) =>
    set({
      session,
      company,
      policyPeriods: policies,
      isAuthenticated: true,
      error: null,
    }),

  clearSession: () =>
    set({
      session: null,
      company: null,
      policyPeriods: [],
      isAuthenticated: false,
      error: null,
    }),

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
