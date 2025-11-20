import React, { useState, useEffect, memo } from 'react';
import { PriceProps } from '../../types';
import { formatCurrency } from '../../utils/formatters';

/**
 * MOLECULE: Animated Price/Market Cap Badge
 */
const PriceUpdateBadge: React.FC<PriceProps> = memo(({ currentPrice, lastPrice, className = '', isMarketCap = false }) => {
    const [color, setColor] = useState('text-[--text-primary]');
    const [pulse, setPulse] = useState('');

    useEffect(() => {
        const diff = currentPrice - lastPrice;

        if (Math.abs(diff) > 0.001) {
            const isUp = diff > 0;
            setColor(isUp ? 'text-[--increase]' : 'text-[--decrease]');
            setPulse(isUp ? 'animate-pulse-up' : 'animate-pulse-down');
        }

        const timeout = setTimeout(() => {
            if (isMarketCap) {
                // Market Cap uses Blue/Red/Yellow
                let mcColorClass = 'text-[--primary-light-blue]'; // Default Blue
                if (currentPrice > 1000000) {
                    mcColorClass = 'text-[--increase]';
                } else if (currentPrice < 10000) {
                    mcColorClass = 'text-[--primary-red]';
                } else if (currentPrice >= 10000 && currentPrice <= 50000) {
                    mcColorClass = 'text-[--primary-yellow]';
                } else {
                    mcColorClass = 'text-[--primary-light-blue]';
                }
                setColor(mcColorClass);
            } else {
                // Price uses primary text color or a default
                setColor('text-[--text-primary]');
            }
            setPulse('');
        }, 2000);

        return () => clearTimeout(timeout);
    }, [currentPrice, lastPrice, isMarketCap]);

    const formattedPrice = formatCurrency(currentPrice);

    return (
        <span
            className={`font-mono transition-colors duration-[2000ms] ${color} ${pulse} ${className}`}
            style={{ willChange: 'color, box-shadow' }}
            dangerouslySetInnerHTML={{ __html: formattedPrice }}
        />
    );
});

export default PriceUpdateBadge;
