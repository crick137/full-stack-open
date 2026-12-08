import diagnoses from '../data/diagnoses.js';
import type { Diagnosis } from '../types.js';

export const getDiagnoses = (): Diagnosis[] => {
  return diagnoses;
};
