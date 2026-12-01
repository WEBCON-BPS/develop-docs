import type {
    AdditionalValidator,
    ValidationResult,
} from '@webcon/js-custom-control-build';
import { phoneNumberPattern } from './phoneNumber';

const invalid = (errorMessage: string): ValidationResult => ({
    isValid: false,
    errorMessage,
});

const additionalValidator: AdditionalValidator = ({ model }) => {
    const value: unknown = model?.value;

    if (value === undefined || value === null || value === '') {
        return { isValid: true };
    }

    if (typeof value !== 'string') {
        return invalid('Invalid model');
    }

    const result = phoneNumberPattern.exec(value);
    if (!result) {
        return invalid(
            "Invalid number. Prefix and number must contain at least one digit (with optional '+' at the prefix beginning)."
        );
    }

    const prefix = result[1] ?? '';
    const number = result[2] ?? '';

    if (number.endsWith('-')) {
        return invalid("Number part cannot end with '-'.");
    }

    if (/^\([+]*0+\)$/.test(prefix)) {
        return invalid('Prefix part cannot contain only zeros.');
    }

    return { isValid: true };
};

export default additionalValidator;
