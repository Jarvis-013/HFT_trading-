import React, { memo } from 'react';
import { UtilityIconProps } from '../../types';
import CustomPopover from '../ui/CustomPopover';

/**
 * ATOM/MOLECULE: Simple Nav/Utility Icon Button
 */
const UtilityIcon: React.FC<UtilityIconProps> = memo(({ Icon, tooltip, className = 'text-[--text-tertiary] hover:text-[--text-primary]', link, onClick }) => {
    const content = (
        <button onClick={onClick} className={`w-4 h-4 flex items-center justify-center transition-colors ${className}`} aria-label={tooltip}>
            <Icon size={14} />
        </button>
    );

    return (
        <CustomPopover content={<div>{tooltip}</div>} side="top">
            {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className='flex items-center'>
                    {content}
                </a>
            ) : content}
        </CustomPopover>
    );
});

export default UtilityIcon;
