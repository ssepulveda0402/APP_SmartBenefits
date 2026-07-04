export type CompanyId = 'cenit' | 'ocensa' | 'roche';

export interface CompanyTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  textOnPrimary: string;
  gradient: [string, string];
}

export interface Company {
  id: CompanyId;
  name: string;
  shortName: string;
  logoUrl: string | number;
  theme: CompanyTheme;
  industry: string;
}
