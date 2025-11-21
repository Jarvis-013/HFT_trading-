'use client';

import React from 'react';
import { Star, Share2, Globe, Search, Copy, MoreHorizontal, Timer, Monitor } from 'lucide-react';

interface TokenDetailHeaderProps {
    token: any;
}

const TokenDetailHeader: React.FC<TokenDetailHeaderProps> = ({ token }) => {
    return (
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[--background]">
            {/* Left: Token Info */}
            <div className="flex items-center space-x-3">
                {/* Token Avatar & Name */}
                <div className="flex items-center space-x-2.5">
                    {/* Token Image with Badge */}
                    <div className="relative w-9 h-9">
                        {/* Gradient Border */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] via-[#DAA520] to-[#996515] rounded opacity-20"></div>
                        <div className="absolute inset-[1px] bg-[#0A0E13] rounded flex items-center justify-center">
                            <img
                                src={token?.avatarIcon || "https://placehold.co/32x32/0A0A0A/FFFFFF?text=T"}
                                alt="Token"
                                className="w-[30px] h-[30px] rounded object-cover"
                            />
                        </div>
                        {/* DEX Badge */}
                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-gradient-to-br from-[#FFD700] via-[#DAA520] to-[#996515] rounded-full flex items-center justify-center">
                            <div className="w-[14px] h-[14px] bg-[#0A0E13] rounded-full flex items-center justify-center">
                                <img src="/images/virtual-curve-grad.svg" alt="DEX" className="w-2.5 h-2.5" />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <div className="flex items-center space-x-1.5">
                            <span className="text-[--text-primary] font-semibold text-[16px] leading-[21px] tracking-[-0.02em]">{token?.name}</span>
                            <button className="text-[--text-tertiary] hover:text-[--text-primary] transition-colors">
                                <span className="text-[14px] leading-[21px] tracking-[-0.02em]">{token?.symbol}</span>
                            </button>
                            <button className="text-[--text-tertiary] hover:text-[--text-primary] transition-colors">
                                <Copy size={14} />
                            </button>
                            <button className="text-[--text-tertiary] hover:text-[--text-primary] transition-colors">
                                <Share2 size={14} />
                            </button>
                            <button className="text-[--text-tertiary] hover:text-[--text-primary] transition-colors">
                                <Star size={14} />
                            </button>
                        </div>
                        <div className="flex items-center space-x-2 text-[--text-tertiary] mt-0.5">
                            <span className="text-[#14F195] text-[12px] leading-[21px] font-medium">{token?.timeSinceLaunch}</span>
                            <a href={token?.twitterUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#5DBCFF] transition-colors">
                                <Globe size={16} />
                            </a>
                            <a href={token?.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[--text-primary] transition-colors">
                                <Globe size={16} />
                            </a>
                            <a href={`https://x.com/search?q=${token?.id}`} target="_blank" rel="noopener noreferrer" className="hover:text-[--text-primary] transition-colors">
                                <Search size={16} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="h-7 w-[1px] bg-white/5"></div>

                {/* Large Price Display */}
                <div className="flex items-center space-x-4">
                    <div className="flex flex-col">
                        <span className={`font-bold text-[28px] leading-none tracking-tight font-mono ${token?.change24h > 0 ? 'text-[#14F195]' : token?.change24h < 0 ? 'text-[#FF4B4B]' : 'text-[--text-primary]'
                            }`}>
                            ${(token?.marketCap / 1000).toFixed(2)}K
                        </span>
                    </div>

                    {/* Stats Grid */}
                    <div className="flex items-center space-x-4 text-[11px]">
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Price</span>
                            <span className="text-[--text-primary] font-mono text-[11px]">${token?.currentPrice?.toFixed(4)}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Liquidity</span>
                            <div className="flex items-center gap-1">
                                <span className="text-[#FFC107] font-mono text-[11px]">${((token?.marketCap / 10) / 1000).toFixed(3)}</span>
                                <i className="ri-drop-line text-[#FFC107] text-[12px]"></i>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Supply</span>
                            <div className="flex items-center gap-1">
                                <span className="text-[--text-primary] font-mono text-[11px]">1B</span>
                                <span className="text-[--text-tertiary]">↺</span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Global Fees Paid</span>
                            <div className="flex items-center gap-1">
                                <img src="/images/sol-fill.svg" alt="SOL" className="w-3.5 h-3.5" />
                                <span className="text-[#52C5FF] font-mono text-[11px]">0.0<sub className="text-[7px]">2</sub>1</span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">B.Curve</span>
                            <span className="text-[#6366f1] font-medium text-[11px]">Migrating</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[--text-tertiary] text-[9px] font-medium mb-0.5">Tax</span>
                            <span className="text-[--text-primary] font-mono text-[11px]">{token?.taxScore}%</span>
                        </div>
                        <div className="flex items-center space-x-1 text-[--text-tertiary]">
                            <i className="ri-vip-crown-2-line text-[14px]"></i>
                            <span className="font-mono text-[11px]">1</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center space-x-2.5 text-[--text-secondary]">
                <button className="hover:text-[--text-primary] transition-colors p-1.5 hover:bg-white/5 rounded">
                    <i className="ri-settings-3-line text-[16px]"></i>
                </button>
                <button className="hover:text-[--text-primary] transition-colors p-1.5 hover:bg-white/5 rounded">
                    <i className="ri-line-height text-[16px]"></i>
                </button>
                <button className="hover:text-[--text-primary] transition-colors p-1.5 hover:bg-white/5 rounded">
                    <i className="ri-money-dollar-circle-line text-[16px]"></i>
                </button>
                <button className="hover:text-[--text-primary] transition-colors p-1.5 hover:bg-white/5 rounded">
                    <i className="ri-arrow-up-down-line text-[16px]"></i>
                </button>
                <button className="hover:text-[--text-primary] transition-colors p-1.5 hover:bg-white/5 rounded">
                    <i className="ri-alarm-add-line text-[16px]"></i>
                </button>
                <button className="hover:text-[--text-primary] transition-colors p-1.5 hover:bg-white/5 rounded">
                    <i className="ri-layout-row-fill text-[16px]"></i>
                </button>
            </div>
        </div>
    );
};

export default TokenDetailHeader;
