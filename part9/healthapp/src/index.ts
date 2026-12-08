import express from 'express';
import { calculateBmi } from './bmiCalculator.js';
import { calculateExercises } from './exerciseCalculator.js';

const app = express();
app.use(express.json());

const PORT = 3000;

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const height = Number(req.query.height);
  const weight = Number(req.query.weight);
  if (
    req.query.height === undefined ||
    req.query.weight === undefined ||
    Number.isNaN(height) ||
    Number.isNaN(weight)
  ) {
    res.status(400).json({ error: 'malformatted parameters' });
    return;
  }
  res.json({ weight, height, bmi: calculateBmi(height, weight) });
});

app.post('/exercises', (req, res) => {
  const body: unknown = req.body;
  if (
    !body ||
    typeof body !== 'object' ||
    !('daily_exercises' in body) ||
    !('target' in body)
  ) {
    res.status(400).json({ error: 'parameters missing' });
    return;
  }
  const dailyExercisesRaw: unknown = body.daily_exercises;
  const targetRaw: unknown = body.target;
  if (
    !Array.isArray(dailyExercisesRaw) ||
    typeof targetRaw !== 'number' ||
    Number.isNaN(targetRaw)
  ) {
    res.status(400).json({ error: 'malformatted parameters' });
    return;
  }
  const dailyExercises: number[] = [];
  for (const hours of dailyExercisesRaw) {
    if (typeof hours !== 'number' || Number.isNaN(hours)) {
      res.status(400).json({ error: 'malformatted parameters' });
      return;
    }
    dailyExercises.push(hours);
  }
  res.json(calculateExercises(dailyExercises, targetRaw));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
