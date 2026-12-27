export class AppError extends Error {
  constructor(type, message) {
    super(message);
    this.name = 'AppError';
    this.type = type; // network | timeout | unauthorized | server | request
  }
}
