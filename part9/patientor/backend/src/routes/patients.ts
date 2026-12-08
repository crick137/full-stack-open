import express from 'express';
import {
  addEntry,
  addPatient,
  getPatientById,
  getPatients,
} from '../services/patientService.js';
import { toNewEntry, toNewPatient } from '../utils.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(getPatients());
});

router.get('/:id', (req, res) => {
  const patient = getPatientById(req.params.id);
  if (!patient) {
    res.status(404).json({ error: 'Patient not found' });
    return;
  }
  res.json(patient);
});

router.post('/', (req, res, next) => {
  try {
    const newPatient = toNewPatient(req.body);
    res.json(addPatient(newPatient));
  } catch (error: unknown) {
    next(error);
  }
});

router.post('/:id/entries', (req, res, next) => {
  try {
    const patient = getPatientById(req.params.id);
    if (!patient) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }
    const newEntry = toNewEntry(req.body);
    const addedEntry = addEntry(patient.id, newEntry);
    res.json(addedEntry);
  } catch (error: unknown) {
    next(error);
  }
});

export default router;
