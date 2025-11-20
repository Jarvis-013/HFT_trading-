'use client';

import React, { useState } from 'react';
import { ChevronDown, RefreshCw, Zap } from 'lucide-react';

interface TokenDetailSidebarProps {
    token: any;
}

const TokenDetailSidebar: React.FC<TokenDetailSidebarProps> = ({ token }) => {
    const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
    const [amount, setAmount] = useState('');

    return (
        <div className="flex flex-col h-full border-l border-white/5 bg-[#0A0E13] w-[340px]">
            {/* Top Stats Row */}
            <div className="grid grid-cols-4 gap-2 p-3 border-b border-white/5 text-[10px] font-mono">
                <div className="flex flex-col">
                    <span className="text-[--text-tertiary] text-[9px] mb-0.5">5m Vol</span>
                    <span className="text-[--text-primary] font-medium">${(token?.volume24h / 20 / 1000).toFixed(1)}K</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[--text-tertiary] text-[9px] mb-0.5">Buys</span>
                    <span className="text-[#14F195] font-medium">72 / ${(token?.volume24h / 40 / 1000).toFixed(0)}K</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[--text-tertiary] text-[9px] mb-0.5">Sells</span>
                    <span className="text-[#FF4B4B] font-medium">2 / ${(token?.volume24h / 100).toFixed(0)}</span>
                </div>
                <div className="flex flex-col text-right">
                    <span className="text-[--text-tertiary] text-[9px] mb-0.5">Net Vol</span>
                    <span className="text-[#14F195] font-medium">+${(token?.volume24h / 50 / 1000).toFixed(1)}K</span>
                </div>
            </div>

            {/* Buy/Sell Tabs */}
            <div className="p-3 border-b border-white/5">
                <div className="flex bg-[#0F1419] rounded-md p-1 mb-3">
                    <button
                        onClick={() => setActiveTab('buy')}
                        className={`flex-1 py-2 text-center text-[13px] font-bold rounded transition-all ${activeTab === 'buy'
                                ? 'bg-[#14F195] text-black shadow-lg'
                                : 'text-[--text-secondary] hover:text-[--text-primary]'
                            }`}
                    >
                        Buy
                    </button>
                    <button
                        onClick={() => setActiveTab('sell')}
                        className={`flex-1 py-2 text-center text-[13px] font-bold rounded transition-all ${activeTab === 'sell'
                                ? 'bg-[#FF4B4B] text-white shadow-lg'
                                : 'text-[--text-secondary] hover:text-[--text-primary]'
                            }`}
                    >
                        Sell
                    </button>
                    <button className="p-2 text-[--text-secondary] hover:text-[--text-primary] transition-colors">
                        <ChevronDown size={14} />
                    </button>
                </div>

                {/* Market/Limit/Adv Tabs */}
                <div className="flex items-center justify-between text-[11px] text-[--text-secondary] mb-3">
                    <div className="flex space-x-3">
                        <span className="text-[--text-primary] border-b border-[--text-primary] pb-0.5 font-medium">Market</span>
                        <span className="hover:text-[--text-primary] cursor-pointer transition-colors">Limit</span>
                        <span className="hover:text-[--text-primary] cursor-pointer transition-colors">Adv.</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-[#0F1419] px-2 py-1 rounded text-[10px]">
                        <Zap size={9} className="text-[#14F195]" />
                        <span className="font-mono">1 ≡ 0</span>
                    </div>
                </div>

                {/* Amount Input */}
                <div className="bg-[#0F1419] border border-white/5 rounded-md p-3 mb-3">
                    <div className="flex justify-between text-[10px] text-[--text-tertiary] mb-2 font-medium">
                        <span>AMOUNT</span>
                        <span>SOL</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <input
                            type="text"
                            placeholder="0.0"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="bg-transparent text-2xl font-mono text-[--text-primary] focus:outline-none w-full placeholder:text-[--text-tertiary]/30"
                        />
                        <div className="flex items-center space-x-1">
                            <span className="text-[10px] bg-[#1A1F26] px-1.5 py-0.5 rounded text-[--text-tertiary]">X</span>
                        </div>
                    </div>
                </div>

                {/* Migration Warning */}
                <div className="bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-md p-3 mb-3 text-[11px] text-[--text-secondary] leading-relaxed">
                    <div className="flex justify-center space-x-1.5 mb-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF4B4B] animate-pulse"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FFA500] animate-pulse" style={{ animationDelay: '0.15s' }}></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#6366f1] animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                    </div>
                    <p className="text-center">
                        This pair is currently migrating. This may take up to 30 minutes. In the meantime, you can still place limit orders, and buy or sell on migration!
                    </p>
                </div>

                {/* Action Button */}
                <button
                    className={`w-full font-bold py-3.5 rounded-md transition-all text-[14px] ${activeTab === 'buy'
                            ? 'bg-[#14F195] text-black hover:bg-[#14F195]/90 shadow-[0_0_25px_rgba(20,241,149,0.35)]'
                            : 'bg-[#FF4B4B] text-white hover:bg-[#FF4B4B]/90 shadow-[0_0_25px_rgba(255,75,75,0.35)]'
                        }`}
                >
                    {activeTab === 'buy' ? `Buy ${token?.symbol}` : `Sell ${token?.symbol}`}
                </button>
            </div>

            {/* Position/PnL Stats */}
            <div className="grid grid-cols-4 gap-2 px-3 py-2.5 border-b border-white/5 text-[10px] text-center">
                <div>
                    <div className="text-[--text-tertiary] text-[9px] mb-0.5">Bought</div>
                    <div className="text-[#6366f1] font-bold font-mono">≡ 0</div>
                </div>
                <div>
                    <div className="text-[--text-tertiary] text-[9px] mb-0.5">Sold</div>
                    <div className="text-[#6366f1] font-bold font-mono">≡ 0</div>
                </div>
                <div>
                    <div className="text-[--text-tertiary] text-[9px] mb-0.5">Holding</div>
                    <div className="text-[#6366f1] font-bold font-mono">≡ 0</div>
                </div>
                <div>
                    <div className="text-[--text-tertiary] text-[9px] mb-0.5">PnL</div>
                    <div className="text-[#14F195] font-bold text-[10px]">+0 (+0%)</div>
                </div>
            </div>

            {/* Presets */}
            <div className="flex justify-between px-3 py-2.5 border-b border-white/5">
                <button className="bg-[#6366f1]/20 text-[#6366f1] text-[10px] font-bold px-3 py-1.5 rounded hover:bg-[#6366f1]/30 transition-colors">
                    PRESET 1
                </button>
                <button className="text-[--text-tertiary] text-[10px] font-bold px-3 py-1.5 rounded hover:bg-[#0F1419] transition-colors">
                    PRESET 2
                </button>
                <button className="text-[--text-tertiary] text-[10px] font-bold px-3 py-1.5 rounded hover:bg-[#0F1419] transition-colors">
                    PRESET 3
                </button>
            </div>

            {/* Token Info Section */}
            <div className="flex-1 p-3 overflow-auto">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-[12px] font-bold text-[--text-primary]">Token Info</span>
                    <RefreshCw size={11} className="text-[--text-tertiary] cursor-pointer hover:text-[--text-primary] transition-colors" />
                </div>

                <div className="bg-[#0F1419] rounded-md p-3 text-center mb-3">
                    <div className="text-[#14F195] text-xl font-bold">{token?.taxScore}%</div>
                    <div className="text-[--text-tertiary] text-[9px] mt-0.5">Tax %</div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-[#0F1419] rounded-md p-2">
                        <div className="text-[#FF4B4B] text-[11px] font-bold">95.43%</div>
                        <div className="text-[--text-tertiary] text-[8px] mt-0.5">Top 10 H.</div>
                    </div>
                    <div className="bg-[#0F1419] rounded-md p-2">
                        <div className="text-[#14F195] text-[11px] font-bold">0%</div>
                        <div className="text-[--text-tertiary] text-[8px] mt-0.5">Dev H.</div>
                    </div>
                    <div className="bg-[#0F1419] rounded-md p-2">
                        <div className="text-[#FF4B4B] text-[11px] font-bold">95.3%</div>
                        <div className="text-[--text-tertiary] text-[8px] mt-0.5">Snipers H.</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TokenDetailSidebar;
