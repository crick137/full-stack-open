import axios from 'axios';
import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import { BrowserRouter as Router, Link, Route, Routes } from 'react-router-dom';
import { Button, Container, Divider, Typography } from '@mui/material';
import { apiBaseUrl } from './constants';
import patientService from './services/patients';
import type { Patient } from './types';
import PatientDetailPage from './components/PatientDetailPage';
import PatientListPage from './components/PatientListPage';

const App = (): ReactElement => {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    void axios.get<void>(`${apiBaseUrl}/ping`);

    const fetchPatientList = async (): Promise<void> => {
      const patients = await patientService.getAll();
      setPatients(patients);
    };
    void fetchPatientList();
  }, []);

  return (
    <div className="App">
      <Router>
        <Container>
          <Typography variant="h3" style={{ marginBottom: '0.5em' }}>
            Patientor
          </Typography>
          <Button component={Link} to="/" variant="contained" color="primary">
            Home
          </Button>
          <Divider sx={{ marginY: 2 }} />
          <Routes>
            <Route
              path="/"
              element={
                <PatientListPage patients={patients} setPatients={setPatients} />
              }
            />
            <Route path="/patients/:id" element={<PatientDetailPage />} />
          </Routes>
        </Container>
      </Router>
    </div>
  );
};

export default App;
