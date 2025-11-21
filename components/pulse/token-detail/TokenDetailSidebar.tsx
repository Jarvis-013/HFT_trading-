'use client';

import React, { useState } from 'react';
import { ChevronDown, RefreshCw, Zap, Edit } from 'lucide-react';

interface TokenDetailSidebarProps {
    token: any;
}

const TokenDetailSidebar: React.FC<TokenDetailSidebarProps> = ({ token }) => {
    const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
    const [amount, setAmount] = useState('');
    const [mode, setMode] = useState('Instant');

    return (
        <div className="flex flex-col h-full border-l border-white/5 bg-[#0A0E13] w-[320px]">
            {/* Top Stats Row */}
            <div className="border-b border-white/5 p-3">
                <div className="grid grid-cols-4 gap-2 text-[10px] font-mono mb-2">
                    <div className="flex flex-col">
                        <span className="text-[--text-tertiary] text-[9px] mb-0.5">5m Vol</span>
                        <span className="text-[--text-secondary] font-medium text-[11px]">$0</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[--text-tertiary] text-[9px] mb-0.5">Buys</span>
                        <div className="flex items-center gap-0.5">
                            <span className="text-[#14F195] font-medium text-[11px]">0</span>
                            <span className="text-[--text-tertiary] text-[11px]">/</span>
                            <span className="text-[#14F195] font-medium text-[11px]">$0</span>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[--text-tertiary] text-[9px] mb-0.5">Sells</span>
                        <div className="flex items-center gap-0.5">
                            <span className="text-[#FF4B4B] font-medium text-[11px]">0</span>
                            <span className="text-[--text-tertiary] text-[11px]">/</span>
                            <span className="text-[#FF4B4B] font-medium text-[11px]">$0</span>
                        </div>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="text-[--text-tertiary] text-[9px] mb-0.5">Net Vol.</span>
                        <span className="text-[#14F195] font-medium text-[11px]">+$0</span>
                    </div>
                </div>
                {/* Buy/Sell Ratio Bar */}
                <div className="flex h-0.5 gap-1 rounded-full overflow-hidden">
                    <div className="flex-1 bg-[#14F195] rounded-l-full"></div>
                    <div className="flex-1 bg-[#FF4B4B] rounded-r-full"></div>
                </div>
            </div>

            {/* Wallet & Mode Selector */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0F1419] border border-white/5 rounded-full hover:bg-white/5 transition-colors">
                        <i className="ri-wallet-line text-[14px] text-[--text-tertiary]"></i>
                        <span className="text-[12px] font-medium text-[--text-secondary]">1</span>
                        <div className="flex items-center gap-1">
                            <img src="/images/sol-fill.svg" alt="SOL" className="w-3.5 h-3.5" />
                            <span className="text-[12px] font-medium text-[--text-secondary]">0</span>
                        </div>
                    </button>
                    <button className="p-1.5 hover:bg-white/5 rounded transition-colors">
                        <Edit size={14} className="text-[--text-secondary]" />
                    </button>
                </div>
                <button className="flex items-center gap-1 text-[--text-secondary] hover:text-[--text-primary] transition-colors">
                    <span className="text-[14px] font-medium">{mode}</span>
                    <ChevronDown size={14} />
                </button>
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
                </div>

                {/* Amount Presets */}
                <div className="flex gap-3 mb-3">
                    <button className="flex-1 h-9 text-[14px] font-medium rounded bg-[#1A1F26] border border-white/5 text-[--text-secondary] hover:bg-white/5 transition-colors">
                        0.01
                    </button>
                    <button className="flex-1 h-9 text-[14px] font-medium rounded bg-[#1A1F26] border border-white/5 text-[--text-secondary] hover:bg-white/5 transition-colors">
                        0.1
                    </button>
                    <button className="flex-1 h-9 text-[14px] font-medium rounded bg-[#1A1F26] border border-white/5 text-[--text-secondary] hover:bg-white/5 transition-colors">
                        1
                    </button>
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
                    <div className="flex items-center justify-center gap-1">
                        <img src="/images/sol-fill.svg" alt="SOL" className="w-3.5 h-3.5" />
                        <div className="text-[#14F195] font-bold font-mono">0</div>
                    </div>
                </div>
                <div>
                    <div className="text-[--text-tertiary] text-[9px] mb-0.5">Sold</div>
                    <div className="flex items-center justify-center gap-1">
                        <img src="/images/sol-fill.svg" alt="SOL" className="w-3.5 h-3.5" />
                        <div className="text-[#FF4B4B] font-bold font-mono">0</div>
                    </div>
                </div>
                <div>
                    <div className="text-[--text-tertiary] text-[9px] mb-0.5">Holding</div>
                    <div className="flex items-center justify-center gap-1">
                        <img src="/images/sol-fill.svg" alt="SOL" className="w-3.5 h-3.5" />
                        <div className="text-[--text-secondary] font-bold font-mono">0</div>
                    </div>
                </div>
                <div>
                    <div className="text-[--text-tertiary] text-[9px] mb-0.5">PnL</div>
                    <div className="flex items-center justify-center gap-1">
                        <img src="/images/sol-fill.svg" alt="SOL" className="w-3.5 h-3.5" />
                        <div className="text-[#14F195] font-bold text-[10px]">+0</div>
                    </div>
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
