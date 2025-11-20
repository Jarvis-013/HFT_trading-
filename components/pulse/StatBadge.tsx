import React, { memo } from 'react';
import { StatBadgeProps } from '../../types';
import { formatPercentage } from '../../utils/formatters';
import CustomPopover from '../ui/CustomPopover';

/**
 * MOLECULE: Percentage/Stat Badge
 */
const StatBadge: React.FC<StatBadgeProps> = memo(({ value, label, Icon, isLarge = false, colorVar, isTime = false }) => {
    const isPositive = value >= 0;

    // sign is defined here
    const sign = isPositive && !isTime ? '+' : '';

    // Determine color and background classes directly using Tailwind/CSS vars
    let colorClass = 'text-[--text-tertiary]';
    let bgColorClass = 'bg-[--background-secondary]';

    // Fallback/Override based on explicit colorVar
    if (colorVar) {
        colorClass = `text-[${colorVar}]`;
        bgColorClass = `bg-[${colorVar}]/10`;
    }
    // Standard Increase/Decrease logic if no explicit colorVar
    else {
        if (isPositive && !isTime) {
            colorClass = 'text-[--increase]';
            bgColorClass = 'bg-[--increase]/10';
        } else if (!isPositive && !isTime) {
            colorClass = 'text-[--decrease]';
            bgColorClass = 'bg-[--decrease]/10';
        }
    }


    return (
        <CustomPopover content={<div>{label} {isTime ? '' : 'Change'}: {isTime ? label : formatPercentage(value)}</div>} side="top">
            <div className={`flex items-center ${isLarge ? 'h-6 px-2 text-xs' : 'h-5 px-1.5 text-[11px]'} rounded-full ${bgColorClass} space-x-1.5 font-medium flex-shrink-0 whitespace-nowrap cursor-pointer transition-colors`}
            >
                {Icon && <Icon size={isLarge ? 12 : 10} className={colorClass} />}
                <span className={`${isLarge ? 'text-xs' : 'text-[11px]'} font-mono ${colorClass}`}>{sign}{isTime ? label : value.toFixed(0) + '%'}</span>
            </div>
        </CustomPopover>
    );
});

export default StatBadge;
