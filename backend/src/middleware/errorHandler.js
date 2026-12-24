
export class RequestValidationError extends Error {
  constructor(errors) {
    super('Invalid request.');
    this.errors = errors;
  }
}

export default function errorHandler(error, _req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof RequestValidationError) {
    return res.status(400).json({
      message: error.message,
      errors: error.errors,
    });
  }

  const status = error.status;

  if (Number.isInteger(status) && status >= 400 && status < 500) {
    return res.status(status).json({
      message: 'Invalid request.'
    });
  }

  return res.status(500).json({
    message: 'Internal server error.'
  });
}
