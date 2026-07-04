import type { Beneficiary } from '../models/beneficiary.model';

const makeFields = (doc: string, eps: string, phone: string, city: string) => [
  { key: 'document',      label: 'Documento de identidad', value: doc },
  { key: 'eps',           label: 'Entidad de salud (EPS)', value: eps },
  { key: 'contact_phone', label: 'Teléfono de contacto',   value: phone },
  { key: 'city',          label: 'Ciudad de residencia',   value: city },
];

export const MOCK_BENEFICIARIES: Record<string, Beneficiary[]> = {
  'usr-cenit-001': [
    {
      id: 'ben-cenit-001',
      firstName: 'María Alejandra',
      lastName: 'Mendoza Torres',
      relationship: 'Cónyuge',
      age: 34,
      birthDate: '1990-03-15',
      dynamicFields: makeFields('1.023.456.789', 'Sura EPS', '+57 312 456 7890', 'Bogotá D.C.'),
    },
    {
      id: 'ben-cenit-002',
      firstName: 'Santiago',
      lastName: 'Mendoza Torres',
      relationship: 'Hijo(a)',
      age: 12,
      birthDate: '2012-07-20',
      dynamicFields: makeFields('1.023.456.790', 'Sura EPS', '+57 312 456 7890', 'Bogotá D.C.'),
    },
    {
      id: 'ben-cenit-003',
      firstName: 'Laura Valentina',
      lastName: 'Mendoza Torres',
      relationship: 'Hijo(a)',
      age: 8,
      birthDate: '2016-11-05',
      dynamicFields: makeFields('1.112.223.334', 'Compensar EPS', '+57 312 456 7890', 'Bogotá D.C.'),
    },
  ],

  'usr-ocensa-001': [
    {
      id: 'ben-ocensa-001',
      firstName: 'Roberto Carlos',
      lastName: 'Vargas Quintero',
      relationship: 'Cónyuge',
      age: 46,
      birthDate: '1978-09-22',
      dynamicFields: makeFields('79.456.321', 'Medimás EPS', '+57 300 987 6543', 'Bogotá D.C.'),
    },
    {
      id: 'ben-ocensa-002',
      firstName: 'Juan Sebastián',
      lastName: 'Vargas Ríos',
      relationship: 'Hijo(a)',
      age: 19,
      birthDate: '2005-04-10',
      dynamicFields: makeFields('1.018.765.432', 'Sanitas EPS', '+57 300 987 6544', 'Bogotá D.C.'),
    },
    {
      id: 'ben-ocensa-003',
      firstName: 'Esperanza',
      lastName: 'Vargas Rodríguez',
      relationship: 'Madre',
      age: 70,
      birthDate: '1954-12-01',
      dynamicFields: makeFields('39.567.890', 'Colmédica EPS', '+57 300 987 6545', 'Medellín'),
    },
  ],

  'usr-roche-001': [
    {
      id: 'ben-roche-001',
      firstName: 'Daniela Carolina',
      lastName: 'Gómez Restrepo',
      relationship: 'Cónyuge',
      age: 37,
      birthDate: '1987-06-18',
      dynamicFields: makeFields('52.789.012', 'Medimás EPS', '+57 315 234 5678', 'Bogotá D.C.'),
    },
    {
      id: 'ben-roche-002',
      firstName: 'Mateo',
      lastName: 'Gómez Restrepo',
      relationship: 'Hijo(a)',
      age: 14,
      birthDate: '2010-02-28',
      dynamicFields: makeFields('1.007.234.567', 'Sanitas EPS', '+57 315 234 5678', 'Bogotá D.C.'),
    },
    {
      id: 'ben-roche-003',
      firstName: 'Isabella',
      lastName: 'Gómez Restrepo',
      relationship: 'Hijo(a)',
      age: 9,
      birthDate: '2015-10-14',
      dynamicFields: makeFields('1.007.234.568', 'Sanitas EPS', '+57 315 234 5678', 'Bogotá D.C.'),
    },
    {
      id: 'ben-roche-004',
      firstName: 'Héctor Manuel',
      lastName: 'Gómez Salcedo',
      relationship: 'Padre',
      age: 68,
      birthDate: '1956-03-07',
      dynamicFields: makeFields('17.345.678', 'Colmédica EPS', '+57 315 234 5679', 'Cali'),
    },
  ],
};
