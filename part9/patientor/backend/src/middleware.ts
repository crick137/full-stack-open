import { z } from 'zod';
import type { NextFunction, Request, Response } from 'express';

export const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (error instanceof z.ZodError) {
    res.status(400).json({ error: error.issues });
    return;
  }
  if (error instanceof Error) {
    res.status(400).json({ error: error.message });
    return;
  }
  next(error);
};

export const unknownEndpoint = (_req: Request, res: Response): void => {
  res.status(404).json({ error: 'unknown endpoint' });
};
