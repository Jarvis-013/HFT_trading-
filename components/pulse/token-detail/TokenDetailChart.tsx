'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import { Settings, Camera, Maximize2, ChevronDown, Plus, Minus, MousePointer2, Type, Pencil, Ruler, Smile } from 'lucide-react';
import { generateChartData, ChartDataPoint } from '../../../utils/mockData';

interface TokenDetailChartProps {
    token: any;
}

const TokenDetailChart: React.FC<TokenDetailChartProps> = ({ token }) => {
    const [data, setData] = useState<ChartDataPoint[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        // Generate initial data
        const initialData = generateChartData(100, token.currentPrice || 1.0);
        setData(initialData);

        // Simulate live updates
        const interval = setInterval(() => {
            setData(prevData => {
                const lastPoint = prevData[prevData.length - 1];
                const change = (Math.random() - 0.48) * (lastPoint.price * 0.005);
                const newPrice = Math.max(0.000001, lastPoint.price + change);
                const newPoint = {
                    time: Date.now(),
                    price: newPrice,
                    volume: Math.random() * 1000
                };
                return [...prevData.slice(1), newPoint];
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [token.currentPrice]);

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                setDimensions({
                    width: containerRef.current.clientWidth,
                    height: containerRef.current.clientHeight
                });
            }
        };

        window.addEventListener('resize', updateDimensions);
        updateDimensions();

        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    const { pathD, minPrice, maxPrice, lastPoint } = useMemo(() => {
        if (data.length === 0 || dimensions.width === 0 || dimensions.height === 0) {
            return { pathD: '', minPrice: 0, maxPrice: 0, lastPoint: null };
        }

        const prices = data.map(d => d.price);
        const minPrice = Math.min(...prices) * 0.99;
        const maxPrice = Math.max(...prices) * 1.01;
        const priceRange = maxPrice - minPrice;

        const width = dimensions.width;
        const height = dimensions.height;

        const points = data.map((d, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - ((d.price - minPrice) / priceRange) * height;
            return `${x},${y}`;
        });

        // Smooth curve using quadratic bezier or just simple lines for financial data
        // Using simple lines for accuracy in this context, or a slightly smoothed polyline
        const pathD = `M${points.join(' L')}`;

        return { pathD, minPrice, maxPrice, lastPoint: data[data.length - 1] };
    }, [data, dimensions]);

    const lastPointY = lastPoint && dimensions.height ?
        dimensions.height - ((lastPoint.price - minPrice) / (maxPrice - minPrice)) * dimensions.height : 0;

    return (
        <div className="flex flex-col h-full bg-[#0b0e11] relative overflow-hidden">
            {/* Chart Toolbar */}
            <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/5 text-[--text-tertiary] text-[11px]">
                <div className="flex items-center space-x-4 overflow-x-auto scrollbar-hide">
                    <div className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors whitespace-nowrap">
                        <span className="font-medium">1s</span>
                        <ChevronDown size={10} />
                    </div>
                    <div className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors whitespace-nowrap">
                        <span className="font-serif italic text-[12px]">fx</span>
                        <span className="font-medium">Indicators</span>
                    </div>
                    <div className="w-[1px] h-3 bg-white/5 hidden sm:block"></div>
                    <div className="cursor-pointer hover:text-[--text-primary] transition-colors font-medium hidden sm:block">Display Options</div>
                    <div className="cursor-pointer hover:text-[--text-primary] transition-colors font-medium hidden md:block">Hide All Bubbles</div>
                    <div className="flex items-center space-x-2.5 hidden lg:flex">
                        <span className="text-[#6366f1] cursor-pointer hover:text-[#6366f1]/80 transition-colors font-medium">USD/SOL</span>
                        <span className="text-[#6366f1] cursor-pointer hover:text-[#6366f1]/80 transition-colors font-medium">MarketCap/Price</span>
                    </div>
                </div>
                <div className="flex items-center space-x-3 flex-shrink-0 ml-2">
                    <div className="flex items-center space-x-1 cursor-pointer hover:text-[--text-primary] transition-colors">
                        <span className="font-medium hidden sm:inline">Axiom</span>
                        <ChevronDown size={10} />
                    </div>
                    <Settings size={13} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Maximize2 size={13} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Camera size={13} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                </div>
            </div>

            {/* Main Chart Area */}
            <div className="flex-1 relative flex">
                {/* Left Drawing Tools - Hidden on mobile */}
                <div className="hidden sm:flex w-9 border-r border-white/5 flex-col items-center py-3 space-y-4 text-[--text-tertiary] z-10 bg-[#0b0e11]">
                    <MousePointer2 size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Plus size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Minus size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Pencil size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Type size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Smile size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                    <Ruler size={15} className="cursor-pointer hover:text-[--text-primary] transition-colors" />
                </div>

                {/* Chart Content */}
                <div className="flex-1 relative overflow-hidden" ref={containerRef}>
                    {/* Header Info Overlay */}
                    <div className="absolute top-3 left-4 text-[11px] font-mono z-10 pointer-events-none">
                        <span className="text-[--text-secondary] hidden sm:inline">{token?.symbol}/USD on Virtual Curve · 1s · axiom.trade</span>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1">
                            <span className="text-[#14F195]">●</span>
                            <span className="text-[#14F195] font-medium">O {formatPrice(lastPoint?.price)}</span>
                            <span className="text-[#14F195] font-medium">H {formatPrice(maxPrice)}</span>
                            <span className="text-[#14F195] font-medium">L {formatPrice(minPrice)}</span>
                            <span className="text-[#14F195] font-medium">C {formatPrice(lastPoint?.price)}</span>
                            <span className="text-[#14F195] font-medium">
                                {token?.change24h > 0 ? '+' : ''}{token?.change24h}%
                            </span>
                        </div>
                    </div>

                    {/* SVG Chart */}
                    <svg className="w-full h-full cursor-crosshair">
                        {/* Grid Lines */}
                        <line x1="0" y1="20%" x2="100%" y2="20%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
                        <line x1="0" y1="40%" x2="100%" y2="40%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
                        <line x1="0" y1="60%" x2="100%" y2="60%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
                        <line x1="0" y1="80%" x2="100%" y2="80%" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />

                        {/* Chart Line */}
                        <path
                            d={pathD}
                            fill="none"
                            stroke="#14F195"
                            strokeWidth="2"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />

                        {/* Current Price Marker & Line */}
                        {lastPoint && (
                            <>
                                {/* "DB" Marker */}
                                <g transform={`translate(${dimensions.width * 0.5}, ${lastPointY})`}>
                                    <circle r="14" fill="#14F195" />
                                    <text
                                        textAnchor="middle"
                                        dy="4"
                                        fill="#000000"
                                        fontSize="11"
                                        fontWeight="bold"
                                    >
                                        DB
                                    </text>
                                </g>

                                {/* Vertical Line from DB marker */}
                                <line
                                    x1={dimensions.width * 0.5}
                                    y1={lastPointY}
                                    x2={dimensions.width * 0.5}
                                    y2="100%"
                                    stroke="#14F195"
                                    strokeWidth="1"
                                    strokeDasharray="3 3"
                                    opacity="0.5"
                                />

                                {/* Horizontal Price Line */}
                                <line
                                    x1="0"
                                    y1={lastPointY}
                                    x2="100%"
                                    y2={lastPointY}
                                    stroke="#14F195"
                                    strokeDasharray="3 3"
                                    opacity="0.4"
                                />

                                {/* Price Label on Right Axis */}
                                <rect
                                    x={dimensions.width - 60}
                                    y={lastPointY - 10}
                                    width="60"
                                    height="20"
                                    fill="#14F195"
                                    rx="2"
                                />
                                <text
                                    x={dimensions.width - 30}
                                    y={lastPointY + 4}
                                    textAnchor="middle"
                                    fill="#000000"
                                    fontSize="11"
                                    fontWeight="bold"
                                >
                                    {formatPrice(lastPoint.price)}
                                </text>
                            </>
                        )}
                    </svg>
                </div>
            </div>

            {/* Bottom Time Axis */}
            <div className="h-8 border-t border-white/5 flex items-center justify-between px-4 text-[10px] text-[--text-tertiary] font-mono bg-[#0b0e11] z-20">
                <span className="hidden sm:inline">21:20:42</span>
                <span>21:21</span>
                <span>21:22</span>
                <span className="hidden sm:inline">21:22:27</span>
                <span>21:23</span>
                <span>21:24</span>
                <div className="flex items-center space-x-2.5 ml-auto sm:ml-0">
                    <span className="hidden sm:inline">21:26:00 (UTC)</span>
                    <span className="cursor-pointer hover:text-[--text-primary]">%</span>
                    <span className="cursor-pointer hover:text-[--text-primary]">log</span>
                    <span className="text-[#6366f1] cursor-pointer hover:text-[#6366f1]/80">auto</span>
                </div>
            </div>
        </div>
    );
};

// Helper to format price compactly
const formatPrice = (price: number | undefined) => {
    if (!price) return '0.00';
    if (price < 1) return price.toFixed(4);
    if (price > 1000) return (price / 1000).toFixed(1) + 'K';
    return price.toFixed(2);
};

export default TokenDetailChart;
