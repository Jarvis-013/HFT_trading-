import React from 'react';

export type TokenStatus = 'New Pairs' | 'Final Stretch' | 'Migrated';
export type IconType = 'SOL' | 'BNB' | 'ETH' | 'USDC';

export interface TokenData {
    id: string;
    name: string;
    symbol: string;
    status: TokenStatus;
    currentPrice: number;
    lastPrice: number;
    marketCap: number;
    volume24h: number;
    timeSinceLaunch: string;
    isVerified: boolean;
    proTraders: number;
    holders: number;
    socialScore: number;
    whaleScore: number;
    taxScore: number;
    txCount: number;
    progressRatio: number;
    change1m: number;
    change5m: number;
    change1h: number;
    change24h: number;
    change7d: number;
    // Degen stats for the bottom row
    holderChange: number; // Icon: User
    devActivity: number; // Icon: DS/Diamond
    sniperScore: number; // Icon: Target
    liquidityLock: number; // Icon: Lock
    clusterScore: number; // Icon: Honeycomb
    liquidity?: number; // Total liquidity value
    websiteUrl: string;
    twitterUrl: string;
    externalLink: string;
    avatarIcon: string;
    badgeIcon: string;
}

export interface SortState {
    key: keyof TokenData;
    direction: 'asc' | 'desc';
}

export interface PopoverProps {
    children: React.ReactNode;
    content: React.ReactNode;
    side?: 'top' | 'right' | 'bottom';
}

export interface AnalysisReport {
    sentiment: string;
    keyFindings: string;
    sources: { uri: string; title: string }[];
}

export interface PriceProps {
    currentPrice: number;
    lastPrice: number;
    className?: string;
    isMarketCap?: boolean;
}

export interface StatBadgeProps {
    value: number;
    label: string;
    Icon?: React.ElementType;
    isLarge?: boolean;
    colorVar?: string;
    isTime?: boolean;
}

export interface UtilityIconProps {
    Icon: React.ElementType;
    tooltip: string;
    className?: string;
    link?: string;
    onClick?: () => void; // Added for button functionality
}

export interface TokenCardProps {
    token: TokenData;
    onAIDeepDive: (token: TokenData) => void;
    onTTSPredict: (token: TokenData) => void;
    isTTSSpeaking: boolean;
}

export interface TokenColumnProps {
    title: string;
    tokens: TokenData[];
    sortState: SortState;
    onSort: (key: keyof TokenData) => void;
    isLoading: boolean;
    error: string | null;
    onAIDeepDive: (token: TokenData) => void;
    onTTSPredict: (token: TokenData) => void;
    isTTSSpeaking: boolean;
}

export interface TokenTabsProps {
    currentTab: TokenStatus;
    onSelectTab: (tab: TokenStatus) => void;
    // We don't need all tokens here, just the structure is enough
}
