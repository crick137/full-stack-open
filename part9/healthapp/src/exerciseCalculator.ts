import { parseExerciseArguments } from './utils.js';

export interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (
  dailyExercises: number[],
  target: number,
): Result => {
  const periodLength = dailyExercises.length;
  const trainingDays = dailyExercises.filter((hours) => hours > 0).length;
  const average =
    dailyExercises.reduce((sum, hours) => sum + hours, 0) / periodLength;
  const success = average >= target;
  const ratio = target === 0 ? 1 : average / target;
  let rating: number;
  let ratingDescription: string;
  if (ratio >= 1) {
    rating = 3;
    ratingDescription = 'great job, target reached';
  } else if (ratio >= 0.5) {
    rating = 2;
    ratingDescription = 'not too bad but could be better';
  } else {
    rating = 1;
    ratingDescription = 'you need to work harder';
  }
  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

if (process.argv[1] === import.meta.filename) {
  try {
    const { target, dailyExercises } = parseExerciseArguments(
      process.argv.slice(2),
    );
    console.log(calculateExercises(dailyExercises, target));
  } catch (error: unknown) {
    let errorMessage = 'Something went wrong.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
  }
}
