export const ERROR_MESSAGES = Object.freeze({
  REQUIRED: (field: string) => `${field} is required`,
  POSITIVE: (field: string) => `${field} must be > 0`,
  RANGE: (field: string, min: number, max: number) => `${field} must be between ${min} and ${max}`,
  ENUM: (field: string, allowed: readonly string[]) => `${field} must be one of: ${allowed.join(', ')}`,
});
