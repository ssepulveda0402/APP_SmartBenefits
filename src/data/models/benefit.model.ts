export type BenefitCategory =
  | 'Salud'
  | 'Vida'
  | 'Autos'
  | 'Odontológico'
  | 'Visión'
  | 'Exequial'
  | 'Invalidez'
  | 'Educación'
  | 'Transporte'
  | 'Accidentes';

export type BenefitStatus = 'active' | 'suspended' | 'pending';

export interface CoverageDetail {
  label: string;
  value: string;
}

export interface Benefit {
  id: string;
  name: string;
  category: BenefitCategory;
  value: number;
  currency: string;
  status: BenefitStatus;
  plan?: string;
  insurer: string;
  policyNumber: string;
  startDate: string;
  endDate: string;
  coverageDetails: CoverageDetail[];
  maxCoveragePerEvent?: number;
  deductible?: number;
  coinsurance?: number;
  annualLimit?: number;
  description: string;
}
