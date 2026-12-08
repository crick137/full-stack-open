import type { Diagnosis } from '../types.js';

const diagnoses: Diagnosis[] = [
  { code: 'S62.5', name: 'Fracture of thumb', latin: 'Fractura pollicis' },
  { code: 'Z57.1', name: 'Occupational exposure to radiation' },
  { code: 'Z74.09', name: 'Other reduced mobility' },
  {
    code: 'M51.2',
    name: 'Other specified intervertebral disc displacement',
    latin: 'Dislocatio disci intervertebralis',
  },
  {
    code: 'J10.1',
    name: 'Influenza with other respiratory manifestations, other influenza virus identified',
    latin: 'Influenza',
  },
  {
    code: 'J06.9',
    name: 'Acute upper respiratory infection, unspecified',
  },
  { code: 'N30.0', name: 'Acute cystitis', latin: 'Cystitis acuta' },
  { code: 'H10.0', name: 'Mucopurulent conjunctivitis' },
  { code: 'J03.0', name: 'Streptococcal tonsillitis' },
  { code: 'L60.1', name: 'Onycholysis' },
  { code: 'Z74.0', name: 'Reduced mobility, bedridden' },
  { code: 'M24.2', name: 'Disorder of ligament' },
  {
    code: 'A15.0',
    name: 'Tuberculosis of lung, confirmed by sputum microscopy with or without culture',
  },
  { code: 'B01.0', name: 'Varicella with meningitis' },
  { code: 'E11.9', name: 'Type 2 diabetes mellitus without complications' },
  { code: 'I10', name: 'Essential (primary) hypertension' },
  { code: 'K35.8', name: 'Other and unspecified acute appendicitis' },
  { code: 'M79.3', name: 'Panniculitis, unspecified' },
  { code: 'R51', name: 'Headache' },
  { code: 'Z00.0', name: 'General medical examination' },
];

export default diagnoses;
