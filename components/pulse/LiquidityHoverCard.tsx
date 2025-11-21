import React, { useState } from 'react';
import { Copy, ExternalLink, Lock, Droplets } from 'lucide-react';
import { formatLargeNumber } from '../../utils/formatters';

interface LiquidityHoverCardProps {
    liquidity: number;
    children: React.ReactNode;
}

const LiquidityHoverCard: React.FC<LiquidityHoverCardProps> = ({ liquidity, children }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative flex items-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}

            {isHovered && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50 w-[260px] bg-[#0F1419] border border-white/20 rounded-lg shadow-2xl p-3 animate-in fade-in zoom-in-95 duration-200">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3 text-[--text-secondary]">
                        <span className="font-mono text-xs">Liquidity Pool</span>
                        <Copy size={12} className="cursor-pointer hover:text-white transition-colors" />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                        {/* Liquidity Box */}
                        <div className="bg-[#1A1F26] rounded p-2 border border-white/5 flex flex-col items-center justify-center text-center">
                            <div className="flex items-center gap-1.5 mb-1">
                                <Droplets size={12} className="text-emerald-400" />
                                <span className="font-mono text-sm font-bold text-white">
                                    ${formatLargeNumber(liquidity)}
                                </span>
                            </div>
                            <div className="text-[10px] text-[--text-tertiary]">Total Value</div>
                        </div>

                        {/* Locked Box */}
                        <div className="bg-[#1A1F26] rounded p-2 border border-white/5 flex flex-col items-center justify-center text-center">
                            <div className="flex items-center gap-1.5 mb-1 text-white">
                                <Lock size={12} className="text-emerald-400" />
                                <span className="font-mono text-sm font-bold">1y</span>
                            </div>
                            <div className="text-[10px] text-[--text-tertiary]">Locked</div>
                        </div>
                    </div>

                    {/* Footer: External Link & Exchange */}
                    <div className="flex items-center justify-between pt-1">
                        <ExternalLink size={14} className="text-[--text-tertiary] hover:text-white cursor-pointer transition-colors" />

                        <div className="flex items-center gap-1.5 bg-[#1A1F26] px-2 py-1 rounded-full border border-white/5">
                            <div className="w-3 h-3 bg-[#8C6EE5] rounded-full flex items-center justify-center">
                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                            </div>
                            <span className="text-[10px] font-medium text-[--text-secondary]">Raydium</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LiquidityHoverCard;
