'use client';

import React from 'react';
import { Settings, Camera, Maximize2, ChevronDown, Plus, Minus, MousePointer2, Type, Pencil, Ruler, Smile } from 'lucide-react';

interface TokenDetailChartProps {
    token: any;
}

const TokenDetailChart: React.FC<TokenDetailChartProps> = ({ token }) => {
    return (
        <div className="flex flex-col h-full bg-[#0b0e11] relative overflow-hidden">
            {/* Chart Toolbar */}
            <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/5 text-[--text-tertiary] text-[11px]">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors">
                        <span className="font-medium">1s</span>
                        <ChevronDown size={10} />
                    </div>
                    <div className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors">
                        <span className="font-serif italic text-[12px]">fx</span>
                        <span className="font-medium">Indicators</span>
                    </div>
                    <div className="w-[1px] h-3 bg-white/5"></div>
                    <div className="cursor-pointer hover:text-[--text-primary] transition-colors font-medium">Display Options</div>
                    <div className="cursor-pointer hover:text-[--text-primary] transition-colors font-medium">Hide All Bubbles</div>
                    <div className="flex items-center space-x-2.5">
                        <span className="text-[#6366f1] cursor-pointer hover:text-[#6366f1]/80 transition-colors font-medium">USD/SOL</span>
                        <span className="text-[#6366f1] cursor-pointer hover:text-[#6366f1]/80 transition-colors font-medium">MarketCap/Price</span>
                    </div>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors">
                        <span className="font-medium">Axiom</span>
                        <ChevronDown size={10} />
                    </div>
                    <Settings size={13} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Maximize2 size={13} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Camera size={13} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                </div>
            </div>

            {/* Main Chart Area */}
            <div className="flex-1 relative">
                {/* Left Drawing Tools */}
                <div className="absolute left-0 top-0 bottom-0 w-9 border-r border-white/5 flex flex-col items-center py-3 space-y-4 text-[--text-tertiary]">
                    <MousePointer2 size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Plus size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Minus size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Pencil size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Type size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Smile size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Ruler size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                </div>

                {/* Chart Content */}
                <div className="absolute left-9 right-0 top-0 bottom-8 p-4">
                    {/* Header Info Overlay */}
                    <div className="absolute top-3 left-4 text-[11px] font-mono z-10">
                        <span className="text-[--text-secondary]">{token?.symbol}/USD on Virtual Curve · 1s · axiom.trade</span>
                        <div className="flex items-center space-x-2.5 mt-1">
                            <span className="text-[#14F195]">●</span>
                            <span className="text-[#14F195] font-medium">O 108K</span>
                            <span className="text-[#14F195] font-medium">H 109K</span>
                            <span className="text-[#14F195] font-medium">L 109K</span>
                            <span className="text-[#14F195] font-medium">C 109K</span>
                            <span className="text-[#14F195] font-medium">{token?.currentPrice?.toFixed(2)} (+{token?.change24h}%)</span>
                        </div>
                    </div>

                    {/* SVG Chart */}
                    <svg className="w-full h-full" preserveAspectRatio="none">
                        {/* Grid Lines */}
                        <line x1="0" y1="20%" x2="100%" y2="20%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
                        <line x1="0" y1="40%" x2="100%" y2="40%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
                        <line x1="0" y1="60%" x2="100%" y2="60%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
                        <line x1="0" y1="80%" x2="100%" y2="80%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />

                        {/* Chart Line (Green Upward Trend) */}
                        <path
                            d="M0,80 Q200,75 400,50 T800,20"
                            fill="none"
                            stroke="#14F195"
                            strokeWidth="2.5"
                        />

                        {/* "DB" Marker */}
                        <circle cx="400" cy="50" r="14" fill="#14F195" />
                        <text
                            x="400"
                            y="55"
                            textAnchor="middle"
                            fill="#000"
                            fontSize="11"
                            fontWeight="bold"
                        >
                            DB
                        </text>
                        <line
                            x1="400"
                            y1="50"
                            x2="400"
                            y2="100%"
                            stroke="#14F195"
                            strokeWidth="1.5"
                            strokeDasharray="3 3"
                            opacity="0.5"
                        />

                        {/* Current Price Line */}
                        <line
                            x1="0"
                            y1="20"
                            x2="100%"
                            y2="20"
                            stroke="#14F195"
                            strokeDasharray="3 3"
                            opacity="0.4"
                        />
                        <rect
                            x="94%"
                            y="12"
                            width="5.5%"
                            height="16"
                            fill="#14F195"
                            rx="3"
                        />
                        <text
                            x="96.75%"
                            y="23"
                            textAnchor="middle"
                            fill="#000"
                            fontSize="10"
                            fontWeight="bold"
                        >
                            109K
                        </text>
                    </svg>
                </div>

                {/* Bottom Time Axis */}
                <div className="absolute bottom-0 left-9 right-0 h-8 border-t border-white/5 flex items-center justify-between px-4 text-[10px] text-[--text-tertiary] font-mono">
                    <span>21:20:42</span>
                    <span>21:21</span>
                    <span>21:22</span>
                    <span>21:22:27</span>
                    <span>21:23</span>
                    <span>21:24</span>
                    <div className="flex items-center space-x-2.5">
                        <span>21:26:00 (UTC)</span>
                        <span className="cursor-pointer hover:text-[--text-primary]">%</span>
                        <span className="cursor-pointer hover:text-[--text-primary]">log</span>
                        <span className="text-[#6366f1] cursor-pointer hover:text-[#6366f1]/80">auto</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TokenDetailChart;
