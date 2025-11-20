import React, { memo } from 'react';
import { TokenTabsProps, TokenStatus } from '../../types';

/**
 * ORGANISM: Token Tabs (Mobile/Tablet View)
 */
const TokenTabs: React.FC<TokenTabsProps> = memo(({ currentTab, onSelectTab }) => {
    const tabs: TokenStatus[] = ['New Pairs', 'Final Stretch', 'Migrated'];

    return (
        <div className="lg:hidden flex justify-start items-center space-x-4 border-b border-[--border-subtle] mb-6 px-4 md:px-6 lg:px-8 -mx-4 md:-mx-6 lg:-mx-8">
            {tabs.map(tab => (
                <button
                    key={tab}
                    onClick={() => onSelectTab(tab)}
                    className={`pb-3 text-base font-semibold transition-colors duration-200 ${tab === currentTab
                            ? 'text-[--text-primary] border-b-2 border-[--primary-color]'
                            : 'text-[--text-tertiary] hover:text-[--text-secondary]'
                        }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
});

export default TokenTabs;
