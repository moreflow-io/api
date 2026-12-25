/** One field the request got wrong, from `details.fieldViolations` on a `VALIDATION_ERROR`. */
export type ApiFieldViolation = {
    field: string;
    code: string;
    description: string;
    reason?: string;
    correction?: string;
    expected?: string;
    validFields?: string[];
    allowedValues?: (string | number | boolean | null)[];
    optionalSuggestion?: string;
    /** JSON for the field only. Never substitute automatically. */
    example?: string;
};
/** The well-formed field violations an error's details name; empty when it names none. */
export declare function fieldViolationsOf(details: Record<string, unknown>): readonly ApiFieldViolation[];
