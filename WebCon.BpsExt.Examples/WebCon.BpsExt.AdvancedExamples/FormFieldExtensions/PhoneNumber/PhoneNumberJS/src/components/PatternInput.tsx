interface PatternInputProps {
    value: string;
    pattern: RegExp;
    className: string;
    onChange: (value: string) => void;
}

const PatternInput = ({
    value,
    pattern,
    className,
    onChange,
}: PatternInputProps) => (
    <input
        type="text"
        className={className}
        value={value}
        onChange={(e) => {
            if (pattern.test(e.target.value)) {
                onChange(e.target.value);
            }
        }}
    />
);

export default PatternInput;
