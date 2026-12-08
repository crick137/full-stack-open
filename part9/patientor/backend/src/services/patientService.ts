import { v1 as uuid } from 'uuid';
import patients from '../data/patients.js';
import type {
  Entry,
  NewEntry,
  NewPatient,
  NonSensitivePatient,
  Patient,
} from '../types.js';

const toEntryWithId = (newEntry: NewEntry): Entry => {
  switch (newEntry.type) {
    case 'Hospital':
      return {
        id: uuid(),
        type: newEntry.type,
        description: newEntry.description,
        date: newEntry.date,
        specialist: newEntry.specialist,
        diagnosisCodes: newEntry.diagnosisCodes,
        discharge: newEntry.discharge,
      };
    case 'OccupationalHealthcare':
      return {
        id: uuid(),
        type: newEntry.type,
        description: newEntry.description,
        date: newEntry.date,
        specialist: newEntry.specialist,
        diagnosisCodes: newEntry.diagnosisCodes,
        employerName: newEntry.employerName,
        sickLeave: newEntry.sickLeave,
      };
    case 'HealthCheck':
      return {
        id: uuid(),
        type: newEntry.type,
        description: newEntry.description,
        date: newEntry.date,
        specialist: newEntry.specialist,
        diagnosisCodes: newEntry.diagnosisCodes,
        healthCheckRating: newEntry.healthCheckRating,
      };
  }
};

export const getPatients = (): NonSensitivePatient[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

export const getPatientById = (id: string): Patient | undefined => {
  return patients.find((patient) => patient.id === id);
};

export const addPatient = (newPatient: NewPatient): Patient => {
  const patient: Patient = {
    id: uuid(),
    name: newPatient.name,
    dateOfBirth: newPatient.dateOfBirth,
    ssn: newPatient.ssn,
    gender: newPatient.gender,
    occupation: newPatient.occupation,
    entries: (newPatient.entries ?? []).map(toEntryWithId),
  };
  patients.push(patient);
  return patient;
};

export const addEntry = (
  patientId: string,
  newEntry: NewEntry,
): Entry | undefined => {
  const patient = getPatientById(patientId);
  if (!patient) return undefined;
  const entry = toEntryWithId(newEntry);
  patient.entries.push(entry);
  return entry;
};
