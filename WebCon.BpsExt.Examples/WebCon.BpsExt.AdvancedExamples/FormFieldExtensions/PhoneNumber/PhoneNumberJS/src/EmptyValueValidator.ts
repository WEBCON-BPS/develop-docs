import type { EmptyValueValidator } from '@webcon/js-custom-control-build';

const emptyValueValidator: EmptyValueValidator = ({ model }) =>
    typeof model?.value === 'string' && model.value !== '';

export default emptyValueValidator;
