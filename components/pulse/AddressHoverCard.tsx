import React, { useState } from 'react';
import { Copy, ExternalLink, Wallet, Clock } from 'lucide-react';

interface AddressHoverCardProps {
    address: string;
    children: React.ReactNode;
}

const AddressHoverCard: React.FC<AddressHoverCardProps> = ({ address, children }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}

            {isHovered && (
                <div className="absolute top-full left-0 mt-2 z-50 w-[260px] bg-[#0F1419] border border-white/20 rounded-lg shadow-2xl p-3 animate-in fade-in zoom-in-95 duration-200">
                    {/* Header: Address & Copy */}
                    <div className="flex items-center justify-between mb-3 text-[--text-secondary]">
                        <span className="font-mono text-xs">{address}</span>
                        <Copy size={12} className="cursor-pointer hover:text-white transition-colors" />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                        {/* Balance Box */}
                        <div className="bg-[#1A1F26] rounded p-2 border border-white/5 flex flex-col items-center justify-center text-center">
                            <div className="flex items-center gap-1.5 mb-1">
                                <Wallet size={12} className="text-[--text-tertiary]" />
                                <div className="flex items-center gap-1">
                                    <img src="/images/sol-fill.svg" alt="SOL" className="w-3 h-3" />
                                    <span className="font-mono text-sm font-bold text-white">0.689</span>
                                </div>
                            </div>
                            <div className="text-[10px] text-[--text-tertiary]">$87.89</div>
                        </div>

                        {/* Funded Box */}
                        <div className="bg-[#1A1F26] rounded p-2 border border-white/5 flex flex-col items-center justify-center text-center">
                            <div className="flex items-center gap-1.5 mb-1 text-white">
                                <Clock size={12} />
                                <span className="font-mono text-sm font-bold">1y</span>
                            </div>
                            <div className="text-[10px] text-[--text-tertiary]">Funded</div>
                        </div>
                    </div>

                    {/* Footer: External Link & Exchange */}
                    <div className="flex items-center justify-between pt-1">
                        <ExternalLink size={14} className="text-[--text-tertiary] hover:text-white cursor-pointer transition-colors" />

                        <div className="flex items-center gap-1.5 bg-[#1A1F26] px-2 py-1 rounded-full border border-white/5">
                            <div className="w-3 h-3 bg-[#F3BA2F] rounded-full flex items-center justify-center">
                                <div className="w-1.5 h-1.5 border-l border-b border-black transform rotate-45 mb-0.5"></div>
                            </div>
                            <span className="text-[10px] font-medium text-[--text-secondary]">Binance</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AddressHoverCard;
