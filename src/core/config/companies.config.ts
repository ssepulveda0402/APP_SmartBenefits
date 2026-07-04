import type { Company } from '../../data/models/company.model';

export const COMPANIES: Record<string, Company> = {
  cenit: {
    id: 'cenit',
    name: 'Cenit Transporte y Logística de Hidrocarburos S.A.S',
    shortName: 'CENIT',
    logoUrl: 'https://cenit-transporte.com/wp-content/uploads/2024/09/logo-1.png',
    industry: 'Transporte de Hidrocarburos',
    theme: {
      primary: '#2B4B6F',
      secondary: '#3A6190',
      accent: '#C5B300',
      background: '#F5F7FA',
      surface: '#FFFFFF',
      textOnPrimary: '#FFFFFF',
      gradient: ['#1A2F46', '#2B4B6F'],
    },
  },
  ocensa: {
    id: 'ocensa',
    name: 'Oleoducto Central S.A. - OCENSA',
    shortName: 'OCENSA',
    logoUrl: require('../../../assets/ocensa-logo.png'),
    industry: 'Infraestructura de Hidrocarburos',
    theme: {
      primary: '#19A301',
      secondary: '#22BC01',
      accent: '#0D6E01',
      background: '#F2FAF2',
      surface: '#FFFFFF',
      textOnPrimary: '#FFFFFF',
      gradient: ['#0A5001', '#19A301'],
    },
  },
  roche: {
    id: 'roche',
    name: 'Roche S.A.S Colombia',
    shortName: 'ROCHE',
    logoUrl: require('../../../assets/roche-logo.png'),
    industry: 'Farmacéutica',
    theme: {
      primary: '#007AC2',
      secondary: '#3DA0D9',
      accent: '#E4003A',
      background: '#F0F8FD',
      surface: '#FFFFFF',
      textOnPrimary: '#FFFFFF',
      gradient: ['#004974', '#007AC2'],
    },
  },
};
