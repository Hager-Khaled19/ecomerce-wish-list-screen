export type ErrorType =
  | 'network'
  | 'timeout'
  | 'unauthorized'
  | 'server'
  | 'request';

export class AppError extends Error {
  type: ErrorType;

  constructor(type: ErrorType, message: string) {
    super(message);
    this.name = 'AppError';
    this.type = type;
  }
}