'use client';

import React from 'react';
import { Star, Share2, Globe, Search, Copy, MoreHorizontal, Timer, Monitor } from 'lucide-react';

interface TokenDetailHeaderProps {
    token: any;
}

const TokenDetailHeader: React.FC<TokenDetailHeaderProps> = ({ token }) => {
    return (
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-[--background]">
            {/* Left: Token Info */}
            <div className="flex items-center space-x-3">
                {/* Token Avatar & Name */}
                <div className="flex items-center space-x-2.5">
                    <img
                        src={token?.avatarIcon || "https://placehold.co/32x32/0A0A0A/FFFFFF?text=T"}
                        alt="Token"
                        className="w-7 h-7 rounded border border-white/10"
                    />
                    <div className="flex flex-col">
                        <div className="flex items-center space-x-1.5">
                            <span className="text-[--text-primary] font-semibold text-[13px]">{token?.name}</span>
                            <span className="text-[--text-tertiary] text-[11px]">{token?.symbol}</span>
                            <Copy size={11} className="text-[--text-tertiary] cursor-pointer hover:text-[--text-primary] transition-colors" />
                            <Star size={11} className="text-[--text-tertiary] cursor-pointer hover:text-[--text-primary] transition-colors" />
                            <Share2 size={11} className="text-[--text-tertiary] cursor-pointer hover:text-[--text-primary] transition-colors" />
                        </div>
                        <div className="flex items-center space-x-1.5 text-[--text-tertiary] mt-0.5">
                            <span className="text-[#14F195] text-[10px] font-medium">{token?.timeSinceLaunch}</span>
                            <Globe size={9} className="opacity-60" />
                            <Share2 size={9} className="opacity-60" />
                            <Search size={9} className="opacity-60" />
                        </div>
                    </div>
                </div>

                <div className="h-7 w-[1px] bg-white/5"></div>

                {/* Large Price Display */}
                <div className="flex items-center space-x-4">
                    <div className="flex flex-col">
                        <span className={`font-bold text-[28px] leading-none tracking-tight font-mono ${token?.change24h > 0 ? 'text-[#14F195]' : token?.change24h < 0 ? 'text-[#FF4B4B]' : 'text-[--text-primary]'
                            }`}>
                            ${(token?.marketCap / 1000).toFixed(2)}M
                        </span>
                    </div>

                    {/* Stats Grid */}
                    <div className="flex items-center space-x-4 text-[11px]">
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Price</span>
                            <span className="text-[--text-primary] font-mono">${token?.currentPrice?.toFixed(4)}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Liquidity</span>
                            <span className="text-[--text-primary] font-mono">${((token?.marketCap / 10) / 1000).toFixed(1)}K</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Supply</span>
                            <span className="text-[--text-primary] font-mono">1B <span className="text-[--text-tertiary]">↺</span></span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Global Fees Paid</span>
                            <span className="text-[#52C5FF] font-mono">≡ 0.0<sub className="text-[7px]">2</sub>1</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">B.Curve</span>
                            <span className="text-[#6366f1] font-medium text-[11px]">Migrating</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Tax</span>
                            <span className="text-[--text-primary] font-mono">{token?.taxScore}%</span>
                        </div>
                        <div className="flex items-center space-x-1 text-[--text-tertiary]">
                            <Monitor size={12} />
                            <span className="font-mono text-[11px]">0</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center space-x-2.5 text-[--text-secondary]">
                <MoreHorizontal size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                <Timer size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                <Monitor size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
            </div>
        </div>
    );
};

export default TokenDetailHeader;
