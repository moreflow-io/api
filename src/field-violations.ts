import { isRecord } from './internal/values.js';

/** One field the request got wrong, from `details.fieldViolations` on a `VALIDATION_ERROR`. */
export type ApiFieldViolation = {
  field: string;
  code: string;
  description: string;
};

function isFieldViolation(value: unknown): value is ApiFieldViolation {
  return (
    isRecord(value) &&
    typeof value.field === 'string' &&
    typeof value.code === 'string' &&
    typeof value.description === 'string'
  );
}

/** The well-formed field violations an error's details name; empty when it names none. */
export function fieldViolationsOf(details: Record<string, unknown>): readonly ApiFieldViolation[] {
  const violations = details.fieldViolations;
  return Array.isArray(violations) ? violations.filter(isFieldViolation) : [];
}
