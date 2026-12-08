import type { Patient } from '../types.js';

const patients: Patient[] = [
  {
    id: 'd2773336-f723-11e9-8f0b-362b9e155667',
    name: 'John McClane',
    dateOfBirth: '1986-07-09',
    ssn: '090786-122X',
    gender: 'male',
    occupation: 'New york city cop',
    entries: [
      {
        id: 'd811e46d-70b3-4d90-b090-600c035a58e7',
        date: '2015-01-02',
        type: 'Hospital',
        specialist: 'MD House',
        diagnosisCodes: ['S62.5'],
        description:
          "Healing time appr. 2 weeks. patient doesn't remember how he got the injury.",
        discharge: {
          date: '2015-01-16',
          criteria: 'Thumb has healed.',
        },
      },
      {
        id: 'fcd59fa6-2f66-4c9e-9d4e-3d5a3c1a7b01',
        date: '2019-08-05',
        type: 'OccupationalHealthcare',
        specialist: 'MD House',
        employerName: 'HyPD',
        diagnosisCodes: ['Z57.1', 'Z74.09', 'M51.2'],
        description:
          'Patient mistakenly found himself in a nuclear plant waste site without protection gear. Very minor radiation poisoning.',
        sickLeave: {
          startDate: '2019-08-05',
          endDate: '2019-08-28',
        },
      },
      {
        id: 'fcd59fa6-2f66-4c9e-9d4e-3d5a3c1a7b02',
        date: '2019-10-20',
        type: 'HealthCheck',
        specialist: 'MD House',
        description: 'Yearly control visit. Cholesterol levels back to normal.',
        healthCheckRating: 0,
      },
    ],
  },
  {
    id: 'd2773598-f723-11e9-8f0b-362b9e155667',
    name: 'Martin Riggs',
    dateOfBirth: '1979-01-30',
    ssn: '080154-124A',
    gender: 'male',
    occupation: 'Cop',
    entries: [
      {
        id: 'fcd59fa6-2f66-4c9e-9d4e-3d5a3c1a7b03',
        date: '2019-10-20',
        type: 'HealthCheck',
        specialist: 'MD House',
        description: 'Yearly control visit. Cholesterol levels back to normal.',
        healthCheckRating: 0,
      },
      {
        id: 'fcd59fa6-2f66-4c9e-9d4e-3d5a3c1a7b04',
        date: '2019-09-10',
        type: 'OccupationalHealthcare',
        specialist: 'MD House',
        employerName: 'HyPD',
        description:
          'Patient reports having a lot of stress at work. Prescribed a vacation.',
        sickLeave: {
          startDate: '2019-09-10',
          endDate: '2019-09-24',
        },
      },
    ],
  },
  {
    id: 'd27736ec-f723-11e9-8f0b-362b9e155667',
    name: 'Hans Gruber',
    dateOfBirth: '1970-04-25',
    ssn: '250470-555L',
    gender: 'male',
    occupation: 'Technician',
    entries: [],
  },
  {
    id: 'd2773822-f723-11e9-8f0b-362b9e155667',
    name: 'Matti Luukkainen',
    dateOfBirth: '1971-01-09',
    ssn: '090171-8890',
    gender: 'male',
    occupation: 'Professor',
    entries: [
      {
        id: 'fcd59fa6-2f66-4c9e-9d4e-3d5a3c1a7b05',
        date: '2019-05-01',
        type: 'HealthCheck',
        specialist: 'MD House',
        description:
          'Yearly control visit. Due to high cholesterol levels, patient is advised to change diet and exercise more.',
        healthCheckRating: 1,
      },
      {
        id: 'fcd59fa6-2f66-4c9e-9d4e-3d5a3c1a7b06',
        date: '2019-08-05',
        type: 'OccupationalHealthcare',
        specialist: 'MD House',
        employerName: 'University of Helsinki',
        diagnosisCodes: ['Z57.1'],
        description:
          'Patient reports pain in the neck and shoulders. Referred to physiotherapy.',
        sickLeave: {
          startDate: '2019-08-05',
          endDate: '2019-08-12',
        },
      },
    ],
  },
];

export default patients;
