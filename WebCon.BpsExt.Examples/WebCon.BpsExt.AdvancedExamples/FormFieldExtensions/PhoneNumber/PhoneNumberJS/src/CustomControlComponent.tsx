import type { CustomControlProps } from '@webcon/js-custom-control-build';
import PhoneNumber from './components/PhoneNumber';

const CustomControlComponent = ({
    fieldConfiguration,
    model,
    onChange,
}: CustomControlProps) => {
    const value = model?.value ?? '';

    if (
        (fieldConfiguration.editMode === 'ReadOnlyHtml' ||
            fieldConfiguration.isDisabled) &&
        !fieldConfiguration.isAdmin
    ) {
        return <span className="form-control-readonly">{value}</span>;
    }

    return (
        <PhoneNumber
            data={value}
            onChange={(newValue) => onChange({ value: newValue })}
        />
    );
};

export default CustomControlComponent;
