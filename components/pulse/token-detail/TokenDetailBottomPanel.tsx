'use client';

import React, { useState } from 'react';
import { ChevronUp, LayoutPanelLeft, Zap, Eye } from 'lucide-react';

const TokenDetailBottomPanel: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Positions');
    const tabs = ['Trades', 'Positions', 'Orders', 'Holders (2)', 'Top Traders', 'Dev Tokens (1)'];

    return (
        <div className="h-[200px] border-t border-white/5 bg-[--background] flex flex-col">
            {/* Tabs */}
            <div className="flex items-center justify-between px-3 border-b border-white/5 bg-[#0A0E13]">
                <div className="flex items-center">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2.5 text-[11px] font-medium border-b-2 transition-colors ${activeTab === tab
                                    ? 'border-[--text-primary] text-[--text-primary]'
                                    : 'border-transparent text-[--text-tertiary] hover:text-[--text-primary]'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <div className="flex items-center space-x-3 text-[--text-tertiary] text-[11px] px-2">
                    <button className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors px-2 py-1 hover:bg-white/5 rounded">
                        <Eye size={12} />
                        <span className="line-through">Show Hidden</span>
                    </button>
                    <button className="flex items-center space-x-1.5 bg-[#6366f1]/20 text-[#6366f1] px-2.5 py-1 rounded border border-[#6366f1]/30 hover:bg-[#6366f1]/30 transition-colors">
                        <Zap size={10} />
                        <span className="font-medium">Instant Trade</span>
                    </button>
                    <button className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors px-2 py-1 hover:bg-white/5 rounded">
                        <LayoutPanelLeft size={12} />
                        <span>Trades Panel</span>
                    </button>
                    <button className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors px-2 py-1 hover:bg-white/5 rounded">
                        <ChevronUp size={12} />
                        <span>USD</span>
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto">
                <table className="w-full text-left text-[11px] text-[--text-secondary]">
                    <thead className="text-[--text-tertiary] font-medium border-b border-white/5 sticky top-0 bg-[--background]">
                        <tr>
                            <th className="px-4 py-2 text-[10px]">Token</th>
                            <th className="px-4 py-2 text-[10px]">Bought</th>
                            <th className="px-4 py-2 text-[10px]">Sold</th>
                            <th className="px-4 py-2 text-[10px]">Remaining</th>
                            <th className="px-4 py-2 text-[10px]">PnL</th>
                            <th className="px-4 py-2 text-right text-[10px]">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="px-4 py-12 text-center text-[--text-tertiary] text-[12px]" colSpan={6}>
                                {activeTab === 'Positions' ? 'No active positions' : `No data for ${activeTab}`}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TokenDetailBottomPanel;
