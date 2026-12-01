export interface PhoneNumberParts {
    prefix: string;
    number: string;
}

export const phoneNumberPattern =
    /^([(][+]?[0-9]{1,3}[)]) ([\d]+|(([\d]+[ -]{1}[\d]*)+))$/;

export const prefixPattern = /^[+]?[0-9]{0,3}$/;

export const numberPattern = /^([\d]*|(([\d]+[ -]{1}[\d]*)*))$/;

const partsPattern = /^(?:\(([^)]*)\))?\s*(.*)$/;

export const emptyPhoneNumber: PhoneNumberParts = { prefix: '', number: '' };

export const parsePhoneNumber = (value: string): PhoneNumberParts => {
    const [, prefix = '', number = ''] = partsPattern.exec(value.trim()) ?? [];

    return {
        prefix: prefixPattern.test(prefix) ? prefix : '',
        number: numberPattern.test(number) ? number : '',
    };
};

export const formatPhoneNumber = ({ prefix, number }: PhoneNumberParts) => {
    const formattedPrefix = prefix ? `(${prefix})` : '';
    return formattedPrefix || number ? `${formattedPrefix} ${number}` : '';
};
