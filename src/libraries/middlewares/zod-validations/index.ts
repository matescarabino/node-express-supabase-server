import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodSchema } from 'zod';

export const validateQueryParams = <T>(schema: ZodSchema<T>) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse(req.query);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const cleanedString = error.message.trim();
      const errors = JSON.parse(cleanedString);
      const parseError = errors.map((error: { path: string[]; message: string }) => ({
        path: error.path,
        message: error.message,
      }));
      return res.status(400).json({
        error: true,
        message: `Query Param validation error. Reading ${parseError[0].path}. Error: ${parseError[0].message}`,
      });
    }
  }
};

export const validateParamsRequest =
  <T>(schema: ZodSchema<T>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.params);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const cleanedString = error.message.trim();
        const errors = JSON.parse(cleanedString);
        const parseError = errors.map((error: { path: string[]; message: string }) => ({
          path: error.path,
          message: error.message,
        }));
        return res.status(400).json({
          error: true,
          message: `Param validation error. Reading ${parseError[0].path}. Error: ${parseError[0].message}`,
        });
      }
    }
  };

export const validateBodyRequest =
  <T>(schema: ZodSchema<T>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedBody = schema.parse(req.body);
      req.body = parsedBody;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const cleanedString = error.message.trim();
        const errors = JSON.parse(cleanedString);
        const parseError = errors.map((error: { path: string[]; message: string }) => ({
          path: error.path,
          message: error.message,
        }));
        return res.status(400).json({
          error: true,
          message: `Body validation error. Reading ${parseError[0].path}. Error: ${parseError[0].message}`,
        });
      }
    }
  };
