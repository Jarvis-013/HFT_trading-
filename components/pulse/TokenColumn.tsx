import React, { useMemo, memo } from 'react';
import { ArrowUpDown, X, Zap, AlignJustify } from 'lucide-react';
import { TokenColumnProps, TokenData } from '../../types';
import TokenCard from './TokenCard';
import { useDisabledNavigation } from '../../hooks/useDisabledNavigation';

/**
 * ORGANISM: Token Column (Card List Container)
 */
const TokenColumn: React.FC<TokenColumnProps> = memo(({
    title, tokens, sortState, onSort, isLoading, error, onAIDeepDive, onTTSPredict, isTTSSpeaking
}) => {

    const handleNavClick = useDisabledNavigation();

    const sortedTokens = useMemo(() => {
        if (!tokens.length) return [];

        return [...tokens].sort((a, b) => {
            const aVal = a[sortState.key] as string | number;
            const bVal = b[sortState.key] as string | number;

            let comparison = 0;
            if (typeof aVal === 'string' && typeof bVal === 'string') {
                comparison = aVal.localeCompare(bVal);
            } else if (typeof aVal === 'number' && typeof bVal === 'number') {
                comparison = aVal - bVal;
            }

            return sortState.direction === 'asc' ? comparison : -comparison;
        });
    }, [tokens, sortState]);

    const SkeletonCard: React.FC = () => (
        <div className="bg-[--background-secondary] border border-[--border-subtle] rounded-xl p-4 shadow-lg h-[280px] sm:h-auto animate-pulse flex flex-col space-y-4">
            <div className="flex justify-between items-start">
                <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-[--background-tertiary] rounded-lg"></div>
                    <div className="flex flex-col space-y-1 pt-0.5">
                        <div className="h-4 bg-[--background-tertiary] rounded w-24"></div>
                        <div className="h-3 bg-[--background-tertiary] rounded w-20"></div>
                    </div>
                </div>
                <div className="flex flex-col items-end space-y-1 pt-0.5">
                    <div className="h-5 bg-[--background-tertiary] rounded w-16"></div>
                    <div className="h-3 bg-[--background-tertiary] rounded w-12"></div>
                </div>
            </div>
            <div className="flex flex-wrap items-center space-x-3 pt-3">
                <div className="h-4 bg-[--background-tertiary] rounded w-16"></div>
                <div className="h-4 bg-[--background-tertiary] rounded w-16"></div>
                <div className="h-4 bg-[--background-tertiary] rounded w-16"></div>
            </div>
            <div className="flex space-x-2 pt-3 border-t border-[--border-subtle]/50">
                <div className="h-6 bg-[--background-tertiary] rounded-full w-1/4"></div>
                <div className="h-6 bg-[--background-tertiary] rounded-full w-1/4"></div>
                <div className="h-6 bg-[--background-tertiary] rounded-full w-1/4"></div>
                <div className="h-8 bg-[--background-tertiary] rounded-full w-1/4 ml-auto"></div>
            </div>
            <div className='flex space-x-2 pt-2 border-t border-[--border-subtle]/50'>
                <div className="h-4 bg-[--background-tertiary] rounded w-1/4"></div>
                <div className="h-4 bg-[--background-tertiary] rounded w-1/4"></div>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col w-full min-w-0 h-full bg-[--background]">

            {/* Column Header (Visible on full layout) */}
            <div className="hidden lg:flex justify-between items-center text-[--text-primary] px-4 py-3 border-b border-white/20 bg-[--background-secondary]">
                <h2 className="text-sm font-semibold">{title}</h2>
                <div className="flex items-center space-x-4">
                    {/* Lightning Icon + Count */}
                    <button onClick={handleNavClick('lightning-mode')} className="flex items-center space-x-1 text-[--text-tertiary] bg-[--background-tertiary] px-2 py-0.5 rounded text-xs hover:text-[--text-primary] transition-colors">
                        <Zap size={10} className="fill-current" />
                        <span className="font-mono">0</span>
                    </button>

                    {/* P1, P2, P3 Controls */}
                    <div className="flex items-center space-x-1 text-[--text-tertiary] text-xs font-mono">
                        <AlignJustify size={12} className="mr-1 text-[--primary-color]" />
                        <button onClick={handleNavClick('preset-p1')} className="text-[--primary-color] cursor-pointer hover:text-white">P1</button>
                        <button onClick={handleNavClick('preset-p2')} className="cursor-pointer hover:text-white">P2</button>
                        <button onClick={handleNavClick('preset-p3')} className="cursor-pointer hover:text-white">P3</button>
                    </div>

                    {/* Sort Icon */}
                    <button onClick={() => onSort('marketCap')} className="text-[--text-tertiary] hover:text-[--text-primary] transition-colors duration-200">
                        <ArrowUpDown size={12} />
                    </button>
                </div>
            </div>

            {/* Content Area: Card List (Scrollable Slider) */}
            {/* Token Cards List - Compact & Scrollable */}
            <div className="overflow-y-auto space-y-2 p-2 max-h-[600px] scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
                {isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)
                ) : error ? (
                    <div className="text-center py-8 text-[--decrease]">
                        <X size={32} className="mx-auto mb-2" />
                        <p className="text-sm">{error}</p>
                    </div>
                ) : sortedTokens.length === 0 ? (
                    <div className="text-center py-8 text-[--text-tertiary]">
                        <AlignJustify size={32} className="mx-auto mb-2" />
                        <p className="text-sm">No tokens in this category</p>
                    </div>
                ) : (
                    sortedTokens.map((token) => (
                        <TokenCard
                            key={token.id}
                            token={token}
                            onAIDeepDive={onAIDeepDive}
                            onTTSPredict={onTTSPredict}
                            isTTSSpeaking={isTTSSpeaking}
                        />
                    ))
                )}
            </div>
        </div>
    );
});

export default TokenColumn;
