import React, { useState, useMemo, memo } from 'react';
import { PopoverProps } from '../../types';

/**
 * ATOM: Custom Popover for Tooltips/Modals
 */
const CustomPopover: React.FC<PopoverProps> = memo(({ children, content, side = 'top' }) => {
    const [isOpen, setIsOpen] = useState(false);

    const positionClasses = useMemo(() => {
        switch (side) {
            case 'right':
                return "left-full top-1/2 transform -translate-y-1/2 ml-2";
            case 'bottom':
                return "top-full left-1/2 transform -translate-x-1/2 mt-2";
            case 'top':
            default:
                return "bottom-full left-1/2 transform -translate-x-1/2 mb-2";
        }
    }, [side]);

    return (
        <div className="relative inline-block">
            <div
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
                className="cursor-pointer"
            >
                {children}
            </div>
            {isOpen && (
                <div
                    className={`absolute z-50 w-48 p-2 text-xs text-[--text-primary] bg-[--background-secondary] border border-[--border-subtle] rounded-lg shadow-xl ${positionClasses} opacity-0 animate-in fade-in-20 duration-300 pointer-events-none`}
                >
                    {content}
                </div>
            )}
        </div>
    );
});

export default CustomPopover;
