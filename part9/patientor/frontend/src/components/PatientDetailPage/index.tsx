import axios from 'axios';
import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import diagnosesService from '../../services/diagnoses';
import patientService from '../../services/patients';
import type { Diagnosis, NewEntry, Patient } from '../../types';
import AddEntryForm from '../AddEntryForm';
import EntryDetails from '../EntryDetails';

const PatientDetailPage = (): ReactElement => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      if (!id) return;
      try {
        const foundPatient = await patientService.getById(id);
        setPatient(foundPatient);
        const foundDiagnoses = await diagnosesService.getAll();
        setDiagnoses(foundDiagnoses);
      } catch (e: unknown) {
        if (axios.isAxiosError(e)) {
          setError(e.response?.data.error as string | undefined ?? 'Failed to load patient');
        } else {
          setError('Failed to load patient');
        }
      }
    };
    void fetchData();
  }, [id]);

  const submitNewEntry = async (values: NewEntry): Promise<void> => {
    if (!patient) return;
    try {
      const entry = await patientService.addEntry(patient.id, values);
      setPatient({ ...patient, entries: [...patient.entries, entry] });
      setFormOpen(false);
      setError(undefined);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        const data = e.response?.data as { error?: unknown } | undefined;
        const message = data?.error;
        setError(typeof message === 'string' ? message : JSON.stringify(message));
      } else {
        setError('Unknown error');
      }
    }
  };

  if (!patient) {
    return (
      <div>
        <Typography variant="h4">Patient not found</Typography>
        {error && <Typography color="error">{error}</Typography>}
      </div>
    );
  }

  return (
    <div>
      <Typography variant="h4" style={{ marginBottom: '0.5em' }}>
        {patient.name}
      </Typography>
      <Typography variant="body1">ssn: {patient.ssn}</Typography>
      <Typography variant="body1">occupation: {patient.occupation}</Typography>
      <Typography variant="body1">date of birth: {patient.dateOfBirth}</Typography>
      <Typography variant="body1">gender: {patient.gender}</Typography>
      <Typography variant="h6" style={{ marginTop: '1em' }}>
        entries
      </Typography>
      {patient.entries.map((entry) => (
        <Box
          key={entry.id}
          style={{ border: '1px solid black', borderRadius: 5, padding: '0.5em', marginBottom: '0.5em' }}
        >
          <EntryDetails entry={entry} diagnoses={diagnoses} />
        </Box>
      ))}
      {error && (
        <Typography color="error" style={{ marginBottom: '1em' }}>
          {error}
        </Typography>
      )}
      {!formOpen && (
        <Button variant="contained" color="primary" onClick={() => setFormOpen(true)}>
          Add New Entry
        </Button>
      )}
      {formOpen && (
        <Box style={{ marginTop: '1em' }}>
          <AddEntryForm
            onSubmit={submitNewEntry}
            onCancel={() => setFormOpen(false)}
            error={error}
          />
        </Box>
      )}
    </div>
  );
};

export default PatientDetailPage;
