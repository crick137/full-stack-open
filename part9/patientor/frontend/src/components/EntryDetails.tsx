import type { ReactElement } from 'react';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import WorkIcon from '@mui/icons-material/Work';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import { Typography } from '@mui/material';
import type { Diagnosis, Entry } from '../types';
import HealthRatingBar from './HealthRatingBar';

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
};

interface EntryDetailsProps {
  entry: Entry;
  diagnoses: Diagnosis[];
}

const diagnosisText = (code: string, diagnoses: Diagnosis[]): string => {
  const diagnosis = diagnoses.find((d) => d.code === code);
  if (!diagnosis) return code;
  return diagnosis.latin
    ? `${code} ${diagnosis.name} (${diagnosis.latin})`
    : `${code} ${diagnosis.name}`;
};

const DiagnosisList = ({ codes, diagnoses }: { codes?: string[]; diagnoses: Diagnosis[] }): ReactElement | null => {
  if (!codes || codes.length === 0) return null;
  return (
    <ul>
      {codes.map((code) => (
        <li key={code}>{diagnosisText(code, diagnoses)}</li>
      ))}
    </ul>
  );
};

const EntryDetails = ({ entry, diagnoses }: EntryDetailsProps): ReactElement => {
  switch (entry.type) {
    case 'Hospital':
      return (
        <div>
          <Typography variant="body1">
            {entry.date} <LocalHospitalIcon />
          </Typography>
          <Typography variant="body2" fontStyle="italic">
            {entry.description}
          </Typography>
          <Typography variant="body2">
            Discharge: {entry.discharge.date} {entry.discharge.criteria}
          </Typography>
          <Typography variant="body2">Diagnosed by {entry.specialist}</Typography>
          <DiagnosisList codes={entry.diagnosisCodes} diagnoses={diagnoses} />
        </div>
      );
    case 'OccupationalHealthcare':
      return (
        <div>
          <Typography variant="body1">
            {entry.date} <WorkIcon /> {entry.employerName}
          </Typography>
          <Typography variant="body2" fontStyle="italic">
            {entry.description}
          </Typography>
          {entry.sickLeave && (
            <Typography variant="body2">
              Sick leave: {entry.sickLeave.startDate} - {entry.sickLeave.endDate}
            </Typography>
          )}
          <Typography variant="body2">Diagnosed by {entry.specialist}</Typography>
          <DiagnosisList codes={entry.diagnosisCodes} diagnoses={diagnoses} />
        </div>
      );
    case 'HealthCheck':
      return (
        <div>
          <Typography variant="body1">
            {entry.date} <MedicalServicesIcon />
          </Typography>
          <Typography variant="body2" fontStyle="italic">
            {entry.description}
          </Typography>
          <HealthRatingBar rating={entry.healthCheckRating} showText={true} />
          <Typography variant="body2">Diagnosed by {entry.specialist}</Typography>
          <DiagnosisList codes={entry.diagnosisCodes} diagnoses={diagnoses} />
        </div>
      );
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
