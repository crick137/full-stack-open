const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && !Number.isNaN(value);

const isNotNumber = (value: unknown): boolean => !isNumber(value);

export const parseBmiArguments = (
  args: string[],
): { height: number; weight: number } => {
  if (args.length < 2) throw new Error('Not enough arguments');
  if (args.length > 2) throw new Error('Too many arguments');
  const height = Number(args[0]);
  const weight = Number(args[1]);
  if (isNotNumber(height) || isNotNumber(weight)) {
    throw new Error('Provided values were not numbers!');
  }
  return { height, weight };
};

export const parseExerciseArguments = (
  args: string[],
): { target: number; dailyExercises: number[] } => {
  if (args.length < 2) throw new Error('Not enough arguments');
  const target = Number(args[0]);
  const dailyExercises = args.slice(1).map((arg) => Number(arg));
  if (
    isNotNumber(target) ||
    dailyExercises.some((hours) => isNotNumber(hours))
  ) {
    throw new Error('Provided values were not numbers!');
  }
  return { target, dailyExercises };
};
