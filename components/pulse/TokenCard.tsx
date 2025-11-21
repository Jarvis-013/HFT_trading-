import React, { useCallback, memo } from 'react';
import { useRouter } from 'next/navigation';
import { User, Search, BarChart2, Crosshair, Ghost, ChefHat, Box, Crown, Trophy, ChevronDown, Volume2 } from 'lucide-react';
import { TokenCardProps } from '../../types';
import { formatLargeNumber } from '../../utils/formatters';
import ImageHoverCard from './ImageHoverCard';
import AddressHoverCard from './AddressHoverCard';
import InsightHoverCard from './InsightHoverCard';
import LiquidityHoverCard from './LiquidityHoverCard';
import Tooltip from './Tooltip';

/**
 * ORGANISM: Token Card (Matching Reference Design)
 */
const TokenCard: React.FC<TokenCardProps> = memo(({ token, onAIDeepDive, onTTSPredict, isTTSSpeaking }) => {
    const addressShort = `${token.id.slice(0, 4)}..${token.id.slice(-4)}`;

    const router = useRouter();
    const handleCardClick = useCallback((e: React.MouseEvent) => {
        if ((e.target as HTMLElement).closest('button')) {
            return;
        }
        router.push(`/token/${token.id}`);
    }, [router, token.id]);

    return (
        <div
            onClick={handleCardClick}
            className="border border-white/20 rounded-lg p-2.5 transition-all duration-200 cursor-pointer flex items-center gap-3 bg-[#0A0E13] hover:border-white/40"
        >
            {/* Token Image with Border */}
            <div className="relative flex-shrink-0">
                <ImageHoverCard token={token}>
                    <div className="w-[60px] h-[60px] rounded border-2 border-white/30 overflow-hidden bg-black">
                        <img
                            src={token.avatarIcon}
                            alt={token.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </ImageHoverCard>
                {/* Platform badge at bottom */}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-red-500 border border-black flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-red-600"></div>
                </div>
                {/* Token ID below image */}
                <AddressHoverCard address={token.id}>
                    <div className="text-[9px] text-[--text-tertiary] text-center mt-0.5 truncate max-w-[60px] cursor-pointer hover:text-[--text-secondary] transition-colors">
                        {addressShort}
                    </div>
                </AddressHoverCard>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                {/* Top Row: Name, Age, Icons, Stats */}
                <div className="flex items-center justify-between gap-2">
                    {/* Left: Name and Age */}
                    <div className="flex items-center gap-2 min-w-0">
                        <Tooltip content="Token Name">
                            <h3 className="text-sm font-bold text-white truncate max-w-[140px]">
                                {token.name}
                            </h3>
                        </Tooltip>
                        <Tooltip content="Time since launch">
                            <span className="text-xs text-emerald-400 flex-shrink-0">32s</span>
                        </Tooltip>
                    </div>

                    {/* Right: MC and Volume */}
                    <div className="flex flex-col items-end text-right flex-shrink-0">
                        <Tooltip content="Market Cap">
                            <div className="flex items-center gap-1">
                                <span className="text-[9px] text-[--text-tertiary]">MC</span>
                                <span className={`text-sm font-bold font-mono ${token.change24h > 0 ? 'text-emerald-400' :
                                    token.change24h < 0 ? 'text-red-400' :
                                        'text-[#5B9FFF]'
                                    }`}>
                                    ${formatLargeNumber(token.marketCap)}
                                </span>
                            </div>
                        </Tooltip>
                        <Tooltip content="24h Volume">
                            <div className="flex items-center gap-1">
                                <span className="text-[9px] text-[--text-tertiary]">V</span>
                                <span className="text-xs font-bold text-[#5B9FFF]">
                                    ${formatLargeNumber(token.volume24h)}
                                </span>
                            </div>
                        </Tooltip>
                    </div>
                </div>

                {/* Separator */}
                <div className="border-t border-white/10 my-1"></div>

                {/* Middle Row: Icons and Additional Stats */}
                <div className="flex items-center justify-between">
                    {/* Left: Icon indicators */}
                    <div className="flex items-center gap-2 text-[--text-tertiary]">
                        <Tooltip content="Holders">
                            <User size={12} />
                        </Tooltip>
                        <Tooltip content="Recent Searches">
                            <Search size={12} />
                        </Tooltip>
                        <Tooltip content="Active Traders">
                            <div className="flex items-center gap-0.5">
                                <User size={12} />
                                <span className="text-[10px] text-blue-400">{token.holders}</span>
                            </div>
                        </Tooltip>
                        <Tooltip content="Volume Spike">
                            <div className="flex items-center gap-0.5">
                                <BarChart2 size={12} />
                                <span className="text-[10px]">0</span>
                            </div>
                        </Tooltip>
                        <Tooltip content="Win Rate">
                            <Trophy size={12} />
                        </Tooltip>
                        <Tooltip content="Top Holder %">
                            <div className="flex items-center gap-0.5">
                                <Crown size={12} className="text-yellow-500" />
                                <span className="text-[10px] text-yellow-500">3/4</span>
                            </div>
                        </Tooltip>
                    </div>

                    {/* Right: F score and TX */}
                    <div className="flex items-center gap-2 text-xs">
                        <Tooltip content="Funding Score">
                            <div className="flex items-center gap-1">
                                <span className="text-[--text-tertiary]">F</span>
                                <span className="text-emerald-400 font-mono">0.0-5</span>
                            </div>
                        </Tooltip>
                        <Tooltip content="Transactions (1m)">
                            <div className="flex items-center gap-1">
                                <span className="text-[--text-tertiary]">TX</span>
                                <span className="text-white">2</span>
                            </div>
                        </Tooltip>
                        <div className="w-4 h-1 bg-emerald-500 rounded"></div>
                    </div>
                </div>

                {/* Separator */}
                <div className="border-t border-white/10 my-1"></div>

                {/* Bottom Row: Percentage Stats */}
                <div className="flex items-center gap-3 text-xs">
                    {/* User icon - RED */}
                    <InsightHoverCard>
                        <div className="flex items-center gap-1 cursor-pointer">
                            <User size={11} className="text-red-400" />
                            <span className="text-red-400 font-mono">
                                80%
                            </span>
                        </div>
                    </InsightHoverCard>

                    {/* ChefHat icon - GREEN */}
                    <LiquidityHoverCard liquidity={token.liquidity || 103000}>
                        <div className="flex items-center gap-1 cursor-pointer">
                            <ChefHat size={11} className="text-emerald-400" />
                            <span className="text-emerald-400 font-mono">0%</span>
                        </div>
                    </LiquidityHoverCard>

                    {/* Crosshair icon - GREEN */}
                    <Tooltip content="Snipers">
                        <div className="flex items-center gap-1">
                            <Crosshair size={11} className="text-emerald-400" />
                            <span className="text-emerald-400 font-mono">0%</span>
                        </div>
                    </Tooltip>

                    {/* Ghost icon - GREEN */}
                    <Tooltip content="Insiders Holding">
                        <div className="flex items-center gap-1">
                            <Ghost size={11} className="text-emerald-400" />
                            <span className="text-emerald-400 font-mono">0%</span>
                        </div>
                    </Tooltip>

                    {/* Hexagon icon - GREEN */}
                    <Tooltip content="Dev Holdings">
                        <div className="flex items-center gap-1">
                            <Box size={11} className="text-emerald-400" />
                            <span className="text-emerald-400 font-mono">0%</span>
                        </div>
                    </Tooltip>

                    {/* Action icons */}
                    <button
                        onClick={(e) => { e.stopPropagation(); onTTSPredict(token); }}
                        className="ml-auto p-1 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
                    >
                        <div className="w-4 h-4 rounded-full border-2 border-red-500"></div>
                    </button>

                    <button className="text-[--text-tertiary] hover:text-white transition-colors text-xs">
                        &gt;&gt;
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); onAIDeepDive(token); }}
                        className="w-5 h-5 rounded-full bg-yellow-500/20 border border-yellow-500 flex items-center justify-center hover:bg-yellow-500/30 transition-colors"
                    >
                        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    </button>
                </div>
            </div>
        </div>
    );
});

export default TokenCard;
