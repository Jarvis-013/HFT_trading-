export const formatCurrency = (value: number): string => {
    const sign = value < 0 ? '-' : '';
    const absValue = Math.abs(value);
    if (absValue >= 1000) {
        return sign + new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            notation: 'compact',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(absValue).replace('$', '$');
    }

    if (absValue < 0.01 && absValue !== 0) {
        const str = absValue.toFixed(8);
        const parts = str.split('.');
        if (!parts[1]) return sign + '$0.00';
        const zeros = parts[1].match(/^0*/)?.[0].length || 0;

        let formattedDecimal = parts[1];
        if (zeros > 0) {
            formattedDecimal = `0<sub>${zeros}</sub>${parts[1].slice(zeros, zeros + 2)}`;
        } else {
            formattedDecimal = parts[1].slice(0, 4);
        }

        return sign + `$0.${formattedDecimal}`;
    }

    return sign + new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(absValue).replace('$', '$');
};

export const formatLargeNumber = (value: number): string => {
    return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value);
};

export const formatPercentage = (value: number): string => {
    const sign = value > 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
};
