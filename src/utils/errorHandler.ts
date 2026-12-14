export class APIError extends Error {
    constructor(message: string) {
    super(message);
    this.name = "APIError";
    
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export function handleError(error: unknown): void {
  if (error instanceof APIError) {
    console.error(`[API Error : ${error.message}`);
  } else if (error instanceof ValidationError) {
    console.error(`[Validation Error]: ${error.message}`);
  } else if (error instanceof Error) {
    console.error(`[Unexpected Error]: ${error.message}`);
  } else {
    console.error(`[Unknown Error]:`, error);
  }
}