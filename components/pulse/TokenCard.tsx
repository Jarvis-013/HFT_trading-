import React, { useCallback, memo } from 'react';
import { useRouter } from 'next/navigation';
import { Globe, MessageCircle, Twitter, Search, Lock, User, BarChart2, Crosshair, Hexagon, Ghost, ChefHat, Box, Copy, Crown, Trophy, CandlestickChart } from 'lucide-react';
import { TokenCardProps } from '../../types';
import { formatCurrency, formatLargeNumber } from '../../utils/formatters';
import CustomPopover from '../ui/CustomPopover';
import PriceUpdateBadge from './PriceUpdateBadge';
import ImageHoverCard from './ImageHoverCard';

/**
 * ORGANISM: Token Card (Final Pixel Perfect Refactor)
 */
const TokenCard: React.FC<TokenCardProps> = memo(({ token, onAIDeepDive, onTTSPredict, isTTSSpeaking }) => {
    const addressShort = `${token.id.slice(0, 4)}..${token.id.slice(-4)}`;

    // Helper for color based on value
    const getColorClass = useCallback((value: number) => {
        if (value > 0) return 'text-increase';
        if (value < 0) return 'text-decrease';
        return 'text-[--text-tertiary]';
    }, []);

    // Helper for background pill color based on value
    const getPillClass = useCallback((value: number) => {
        if (value > 0) return 'bg-[rgba(47,227,172,0.1)] text-increase border border-[rgba(47,227,172,0.2)]';
        if (value < 0) return 'bg-[rgba(236,57,122,0.1)] text-decrease border border-[rgba(236,57,122,0.2)]';
        return 'bg-[--background-tertiary] text-[--text-tertiary] border border-white/10';
    }, []);

    // Progress bar segmentation
    const buyRatio = Math.floor(token.progressRatio * 100);
    const sellRatio = 100 - buyRatio;

    const isPositive = token.change24h >= 0;
    const dynamicBorderClass = isPositive ? 'border-increase/50 hover:border-increase' : 'border-decrease/50 hover:border-decrease';
    const dynamicBgClass = isPositive ? 'bg-[rgba(47,227,172,0.03)]' : 'bg-[rgba(236,57,122,0.03)]';

    const router = useRouter();
    const handleCardClick = useCallback((e: React.MouseEvent) => {
        // Prevent navigation if clicking on interactive elements that stop propagation
        if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('a')) {
            return;
        }
        router.push(`/token/${token.id}`);
    }, [router, token.id]);

    return (
        <div
            onClick={handleCardClick}
            className={`${dynamicBgClass} border ${dynamicBorderClass} rounded-[8px] p-3 transition-all duration-200 cursor-pointer flex space-x-3 h-auto w-full relative group hover:shadow-lg hover:shadow-[rgba(47,227,172,0.1)] hover:z-20`}
            style={{ boxShadow: isPositive ? 'none' : 'none' }} // Placeholder for potential custom shadow logic
        >
            {/* --- Left Column: Image --- */}
            <div className="relative w-[88px] h-[88px] flex-shrink-0">
                <ImageHoverCard token={token}>
                    <div className="w-full h-full rounded-[4px] overflow-hidden border border-increase bg-[--background-tertiary]">
                        <img
                            src={token.avatarIcon}
                            alt={token.symbol}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/88x88/0A0A0A/FFFFFF?text=T' }}
                        />
                    </div>
                </ImageHoverCard>
                {/* Pill/Capsule Badge */}
                <div className="absolute -bottom-1 -right-1 bg-[--background] rounded-full p-[2px] pointer-events-none">
                    <div className="bg-[--background-tertiary] rounded-full p-0.5">
                        <div className="w-3 h-3 rounded-full bg-increase flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white rounded-full transform rotate-45"></div>
                        </div>
                    </div>
                </div>
                {/* Quick Address Overlay (Bottom Left) */}
                <div className="absolute -bottom-5 left-0 w-full text-center pointer-events-none">
                    <span className="text-[10px] text-[--text-tertiary] font-mono truncate block w-full">{token.name.slice(0, 4)}...pump</span>
                </div>
            </div>

            {/* --- Right Column: Content --- */}
            <div className="flex-1 flex flex-col justify-between min-w-0 pl-1">

                {/* Row 1: Header (Name, Symbol, Copy | MC) */}
                <div className="flex justify-between items-start leading-none mb-1">
                    <div className="flex items-center space-x-1.5 min-w-0">
                        <span className="text-[--text-primary] font-bold text-sm truncate">{token.name}</span>
                        <span className="text-[--text-tertiary] text-sm truncate">{token.symbol}</span>
                        <Copy size={10} className="text-[--text-tertiary] cursor-pointer hover:text-[--text-primary]" />
                    </div>

                    <div className="flex items-center space-x-1 flex-shrink-0">
                        <span className="text-[--text-tertiary] text-[10px] font-bold">MC</span>
                        <PriceUpdateBadge
                            currentPrice={token.marketCap}
                            lastPrice={token.marketCap}
                            className="text-[--primary-light-blue] font-bold text-sm font-mono"
                            isMarketCap={true}
                        />
                    </div>
                </div>

                {/* Row 2: Time, Icons, Stats | V, TX, Progress */}
                <div className="flex justify-between items-center mb-2">
                    {/* Left Side: Time + Icons */}
                    <div className="flex items-center space-x-2 text-[--text-tertiary] text-[10px]">
                        <span className="text-increase font-mono">{token.timeSinceLaunch}</span>
                        <div className="flex items-center space-x-1.5 border-l border-white/10 pl-2">
                            <MessageCircle size={10} className="text-[#C13584]" /> {/* Instagram-ish color */}
                            <div className="w-2.5 h-2.5 rounded-full border border-[--text-tertiary]"></div> {/* Pill icon placeholder */}
                            <Search size={10} />
                        </div>
                        <div className="flex items-center space-x-2 border-l border-white/10 pl-2 font-mono">
                            <div className="flex items-center space-x-0.5 cursor-help" title="Holders">
                                <User size={10} />
                                <span className="text-[--text-primary]">1</span>
                            </div>
                            <div className="flex items-center space-x-0.5 cursor-help" title="Charts">
                                <CandlestickChart size={10} />
                                <span className="text-[--text-primary]">1</span>
                            </div>
                            <div className="flex items-center space-x-0.5 cursor-help" title="Wins">
                                <Trophy size={10} />
                                <span className="text-[--text-primary]">0</span>
                            </div>
                            <div className="flex items-center space-x-0.5 cursor-help" title="Rank">
                                <Crown size={10} />
                                <span className="text-[--text-primary]">0/3</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: V, TX, Progress */}
                    <div className="flex flex-col items-end">
                        <div className="flex items-center space-x-1 mb-0.5" title="24h Volume">
                            <span className="text-[--text-tertiary] text-[9px] cursor-help">V</span>
                            <span className="text-[--text-primary] font-mono text-sm font-bold">{formatCurrency(token.volume24h)}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-[9px] font-mono">
                            <span className="text-[--text-tertiary] cursor-help" title="Whale Score">F <span className="text-[--primary-light-blue]">{token.whaleScore.toFixed(2)}</span></span>
                            <span className="text-[--text-tertiary] cursor-help" title="Transaction Count">TX <span className="text-[--text-primary]">{token.txCount}</span></span>
                            {/* Progress Bar */}
                            <div className="w-6 h-[3px] bg-[--secondary-stroke] rounded-full overflow-hidden flex" title={`Buy/Sell Ratio: ${buyRatio}/${sellRatio}`}>
                                <div className="h-full bg-increase" style={{ width: `${buyRatio}%` }}></div>
                                <div className="h-full bg-decrease" style={{ width: `${sellRatio}%` }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 3: Pills Stats Grid (5 Columns) */}
                <div className="flex items-center space-x-1.5 mt-auto">

                    {/* Pill 1: Holder Change */}
                    <div className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-[6px] text-[10px] font-mono font-bold ${getPillClass(token.holderChange)}`}>
                        <User size={10} className="fill-current opacity-80" />
                        <span>{token.holderChange}%</span>
                    </div>

                    {/* Pill 2: Chef Hat (Dev Activity) */}
                    <div className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-[6px] text-[10px] font-mono font-bold ${getPillClass(token.devActivity)}`}>
                        <ChefHat size={10} className="fill-current opacity-80" />
                        <span>{token.devActivity}%</span>
                        <span className="text-[9px] opacity-70 font-normal">47m</span>
                    </div>

                    {/* Pill 3: Sniper Score */}
                    <div className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-[6px] text-[10px] font-mono font-bold ${getPillClass(token.sniperScore)}`}>
                        <Crosshair size={10} className="fill-current opacity-80" />
                        <span>{token.sniperScore}%</span>
                    </div>

                    {/* Pill 4: Ghost */}
                    <div className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-[6px] text-[10px] font-mono font-bold ${getPillClass(0)}`}> {/* Mocked 0% for Ghost */}
                        <Ghost size={10} className="fill-current opacity-80" />
                        <span>0%</span>
                    </div>

                    {/* Pill 5: Cube */}
                    <div className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-[6px] text-[10px] font-mono font-bold ${getPillClass(0)}`}> {/* Mocked 0% for Cube */}
                        <Box size={10} className="fill-current opacity-80" />
                        <span>0%</span>
                    </div>

                </div>

            </div>
        </div>
    );
});

export default TokenCard;
