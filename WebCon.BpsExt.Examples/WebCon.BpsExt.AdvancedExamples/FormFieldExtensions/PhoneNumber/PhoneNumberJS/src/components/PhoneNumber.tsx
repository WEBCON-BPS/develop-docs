import { useState, type FocusEvent } from 'react';
import {
    emptyPhoneNumber,
    formatPhoneNumber,
    numberPattern,
    parsePhoneNumber,
    prefixPattern,
} from '../phoneNumber';
import PatternInput from './PatternInput';
import './PhoneNumber.css';

interface PhoneNumberProps {
    data: string;
    onChange: (value: string) => void;
}

const PhoneNumber = ({ data, onChange }: PhoneNumberProps) => {
    const [parts, setParts] = useState(() => parsePhoneNumber(data));
    const [committedData, setCommittedData] = useState(data);

    if (data !== committedData) {
        setCommittedData(data);
        setParts(parsePhoneNumber(data));
    }

    const commit = (value: string) => {
        if (value !== committedData) {
            setCommittedData(value);
            onChange(value);
        }
    };

    const onBlur = (e: FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            commit(formatPhoneNumber(parts));
        }
    };

    const clear = () => {
        setParts(emptyPhoneNumber);
        commit('');
    };

    return (
        <div className="phone-number" onBlur={onBlur}>
            <span className="phone-number__bracket">(</span>
            <PatternInput
                className="phone-number__input phone-number__prefix"
                pattern={prefixPattern}
                value={parts.prefix}
                onChange={(prefix) => setParts({ ...parts, prefix })}
            />
            <span className="phone-number__bracket">)</span>
            <PatternInput
                className="phone-number__input phone-number__number"
                pattern={numberPattern}
                value={parts.number}
                onChange={(number) => setParts({ ...parts, number })}
            />
            <button
                type="button"
                className="phone-number__clear"
                aria-label="Clear"
                onClick={clear}
            >
                <img src="assets/clear" alt="" />
            </button>
        </div>
    );
};

export default PhoneNumber;
