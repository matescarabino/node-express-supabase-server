import { Boom, internal, isBoom, notFound } from '@hapi/boom';
import { type NextFunction, type Request, type Response } from 'express';

const handleError = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
  const normalizedError = normalizeError(error);

  const { output, message, data } = normalizedError;

  if (isBoom(normalizedError)) {
    const { statusCode, payload } = output;
    const errorCode = data?.errorCode;

    return res.status(statusCode).json({
      error: true,
      message: payload.message,
      errorCode,
    });
  }

  return res.status(output.statusCode).json({
    message,
    ...(data != null && { data }),
  });
};

// The input might won't be 'Boom' or even 'Error' instance, the output of this function will be - Boom
const normalizeError = (errorToHandle: unknown): Boom => {
  if (isBoom(errorToHandle)) {
    return errorToHandle;
  }

  if (errorToHandle instanceof Error) {
    const appError = new Boom(errorToHandle);
    appError.stack = errorToHandle.stack;
    return appError;
  }

  return internal();
};

const invalidPathHandler = (req: Request, _res: Response, next: NextFunction) => {
  next(notFound(`Path ${req.originalUrl} does not exist for ${req.method} method`));
};

export { handleError, invalidPathHandler };
