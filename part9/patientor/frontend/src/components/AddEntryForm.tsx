import { useState } from 'react';
import type { ReactElement } from 'react';
import {
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import type { Entry, HealthCheckRating, NewEntry } from '../types';

type EntryType = Entry['type'];

interface AddEntryFormProps {
  onSubmit: (values: NewEntry) => Promise<void>;
  onCancel: () => void;
  error?: string;
}

const AddEntryForm = ({ onSubmit, onCancel, error }: AddEntryFormProps): ReactElement => {
  const [entryType, setEntryType] = useState<EntryType>('HealthCheck');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [specialist, setSpecialist] = useState('');
  const [diagnosisCodes, setDiagnosisCodes] = useState('');
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(0);
  const [dischargeDate, setDischargeDate] = useState('');
  const [dischargeCriteria, setDischargeCriteria] = useState('');
  const [employerName, setEmployerName] = useState('');
  const [sickLeaveStart, setSickLeaveStart] = useState('');
  const [sickLeaveEnd, setSickLeaveEnd] = useState('');

  const parsedDiagnosisCodes = (): string[] | undefined => {
    const codes = diagnosisCodes
      .split(',')
      .map((code) => code.trim())
      .filter((code) => code.length > 0);
    return codes.length > 0 ? codes : undefined;
  };

  const submit = (event: React.SyntheticEvent): void => {
    event.preventDefault();
    const codes = parsedDiagnosisCodes();
    let values: NewEntry;
    switch (entryType) {
      case 'Hospital':
        values = {
          type: 'Hospital',
          date,
          description,
          specialist,
          diagnosisCodes: codes,
          discharge: { date: dischargeDate, criteria: dischargeCriteria },
        };
        break;
      case 'OccupationalHealthcare':
        values = {
          type: 'OccupationalHealthcare',
          date,
          description,
          specialist,
          diagnosisCodes: codes,
          employerName,
          sickLeave:
            sickLeaveStart && sickLeaveEnd
              ? { startDate: sickLeaveStart, endDate: sickLeaveEnd }
              : undefined,
        };
        break;
      case 'HealthCheck':
        values = {
          type: 'HealthCheck',
          date,
          description,
          specialist,
          diagnosisCodes: codes,
          healthCheckRating,
        };
        break;
      default: {
        const _exhaustiveCheck: never = entryType;
        throw new Error(`Unhandled entry type: ${_exhaustiveCheck as string}`);
      }
    }
    void onSubmit(values);
  };

  return (
    <form onSubmit={submit}>
      <Typography variant="h6">New entry</Typography>
      {error && (
        <Typography color="error" style={{ marginBottom: '1em' }}>
          {error}
        </Typography>
      )}
      <Grid container spacing={2}>
        <Grid size={12}>
          <FormControl fullWidth>
            <InputLabel id="entry-type-label">Type</InputLabel>
            <Select
              labelId="entry-type-label"
              label="Type"
              value={entryType}
              onChange={(event) => setEntryType(event.target.value as EntryType)}
            >
              <MenuItem value="HealthCheck">HealthCheck</MenuItem>
              <MenuItem value="Hospital">Hospital</MenuItem>
              <MenuItem value="OccupationalHealthcare">OccupationalHealthcare</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={12}>
          <TextField
            label="Date"
            type="date"
            fullWidth
            value={date}
            InputLabelProps={{ shrink: true }}
            onChange={(event) => setDate(event.target.value)}
          />
        </Grid>
        <Grid size={12}>
          <TextField
            label="Description"
            fullWidth
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </Grid>
        <Grid size={12}>
          <TextField
            label="Specialist"
            fullWidth
            value={specialist}
            onChange={(event) => setSpecialist(event.target.value)}
          />
        </Grid>
        <Grid size={12}>
          <TextField
            label="Diagnosis codes"
            helperText="Comma separated diagnosis codes"
            fullWidth
            value={diagnosisCodes}
            onChange={(event) => setDiagnosisCodes(event.target.value)}
          />
        </Grid>
        {entryType === 'Hospital' && (
          <>
            <Grid size={12}>
              <TextField
                label="Discharge date"
                type="date"
                fullWidth
                value={dischargeDate}
                InputLabelProps={{ shrink: true }}
                onChange={(event) => setDischargeDate(event.target.value)}
              />
            </Grid>
            <Grid size={12}>
              <TextField
                label="Discharge criteria"
                fullWidth
                value={dischargeCriteria}
                onChange={(event) => setDischargeCriteria(event.target.value)}
              />
            </Grid>
          </>
        )}
        {entryType === 'OccupationalHealthcare' && (
          <>
            <Grid size={12}>
              <TextField
                label="Employer"
                fullWidth
                value={employerName}
                onChange={(event) => setEmployerName(event.target.value)}
              />
            </Grid>
            <Grid size={12}>
              <TextField
                label="Sick leave start date"
                type="date"
                fullWidth
                value={sickLeaveStart}
                InputLabelProps={{ shrink: true }}
                onChange={(event) => setSickLeaveStart(event.target.value)}
              />
            </Grid>
            <Grid size={12}>
              <TextField
                label="Sick leave end date"
                type="date"
                fullWidth
                value={sickLeaveEnd}
                InputLabelProps={{ shrink: true }}
                onChange={(event) => setSickLeaveEnd(event.target.value)}
              />
            </Grid>
          </>
        )}
        {entryType === 'HealthCheck' && (
          <Grid size={12}>
            <FormControl fullWidth>
              <InputLabel id="health-check-rating-label">Health check rating</InputLabel>
              <Select
                labelId="health-check-rating-label"
                label="Health check rating"
                value={healthCheckRating}
                onChange={(event) => setHealthCheckRating(Number(event.target.value) as HealthCheckRating)}
              >
                <MenuItem value={0}>Healthy</MenuItem>
                <MenuItem value={1}>LowRisk</MenuItem>
                <MenuItem value={2}>HighRisk</MenuItem>
                <MenuItem value={3}>CriticalRisk</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        )}
        <Grid size={12}>
          <Button type="submit" variant="contained" color="primary">
            Add
          </Button>
          <Button onClick={onCancel} style={{ marginLeft: '0.5em' }}>
            Cancel
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default AddEntryForm;
