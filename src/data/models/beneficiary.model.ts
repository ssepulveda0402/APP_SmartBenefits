export type Relationship =
  | 'Cónyuge'
  | 'Hijo(a)'
  | 'Padre'
  | 'Madre'
  | 'Hermano(a)'
  | 'Otro';

export interface DynamicField {
  key: string;
  label: string;
  value: string;
  icon?: string;
}

export interface Beneficiary {
  id: string;
  firstName: string;
  lastName: string;
  relationship: Relationship;
  age: number;
  birthDate: string;
  dynamicFields: DynamicField[];
  isPrimary: boolean;
  coveragePercentage: number;
}
