import React, { memo } from 'react';
import { TokenTabsProps, TokenStatus } from '../../types';

/**
 * ORGANISM: Token Tabs (Mobile/Tablet View)
 */
const TokenTabs: React.FC<TokenTabsProps> = memo(({ currentTab, onSelectTab }) => {
    const tabs: TokenStatus[] = ['New Pairs', 'Final Stretch', 'Migrated'];

    return (
        <div className="lg:hidden flex items-center gap-2 p-3 border-b border-white/10 bg-white/5">
            {tabs.map(tab => (
                <button
                    key={tab}
                    onClick={() => onSelectTab(tab)}
                    className={`px-4 py-2 text-sm font-bold rounded-lg transition-all duration-200 ${tab === currentTab
                        ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                        : 'text-[--text-secondary] hover:text-white hover:bg-white/5'
                        }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
});

export default TokenTabs;
