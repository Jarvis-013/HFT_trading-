import { TokenData, TokenStatus } from '../types';

export const generateMockData = (count: number, status: TokenStatus): TokenData[] => {
    const data: TokenData[] = [];
    const tokenNames = ['WIGGAZ', 'smella', 'coc', 'ICM', 'BCOMBAT', 'cot', 'chimp', 'Amazon', 'MTX-Max', 'UPTA', 'Pico', 'FliprCoinBase', 'CREATIX', 'BOMB', 'Ukyo-E', 'Solanamon', 'Rally', 'Hayashi Yoshimasa', 'NVIDIA'];
    const tokenSymbols = ['WIGGAZ in Aagartha', 'I smell a runner', 'COC', 'Internet Capital Markets', 'Blender Combat', 'COT', 'chimp chimp', 'Amazon Amazon', 'Multi-Tx Max', 'UPTA', 'Pico of Pico', 'FliprCoinBase', 'CREATIX', 'BOMB', '浮世絵', 'Solanamon', 'Santa Claus Rally', 'Hayashi Yoshimasa', 'NVIDIA'];
    const badgeIcons = ['SOL', 'BNB', 'ETH', 'USDC'];

    for (let i = 0; i < count; i++) {
        const basePrice = Math.random() * 5 + 0.1;
        const price = parseFloat((basePrice * (i < 3 ? 100 : 1)).toFixed(3));
        const tokenName = tokenNames[(i + (status === 'Final Stretch' ? 5 : status === 'Migrated' ? 10 : 0)) % tokenNames.length];
        const tokenSymbol = tokenSymbols[(i + (status === 'Final Stretch' ? 5 : status === 'Migrated' ? 10 : 0)) % tokenSymbols.length];
        const contract = `${Math.random().toString(36).substring(2, 6)}...pump`;

        data.push({
            id: contract,
            name: tokenName,
            symbol: tokenSymbol,
            status,
            currentPrice: price,
            lastPrice: price,
            volume24h: Math.floor(Math.random() * 50000 + 10000),
            marketCap: parseFloat((Math.random() * 100 + 1).toFixed(2)) * 1000,
            timeSinceLaunch: `${Math.floor(Math.random() * 59) + 1}${Math.random() > 0.5 ? 's' : 'm'}`,
            isVerified: Math.random() > 0.5,
            proTraders: Math.floor(Math.random() * 50),
            holders: Math.floor(Math.random() * 5000 + 100),
            socialScore: parseFloat((Math.random() * 10).toFixed(2)),
            whaleScore: parseFloat((Math.random() * 10).toFixed(2)),
            taxScore: parseFloat((Math.random() * 10).toFixed(2)),
            txCount: Math.floor(Math.random() * 100 + 20),
            progressRatio: Math.random() * 0.9 + 0.1,
            change1m: parseFloat((Math.random() * 10 - 5).toFixed(2)),
            change5m: parseFloat((Math.random() * 20 - 10).toFixed(2)),
            change1h: parseFloat((Math.random() * 30 - 15).toFixed(2)),
            change24h: parseFloat((Math.random() * 60 - 30).toFixed(2)),
            change7d: parseFloat((Math.random() * 120 - 60).toFixed(2)),
            holderChange: parseFloat((Math.random() * 100 - 20).toFixed(0)),
            devActivity: parseFloat((Math.random() * 100).toFixed(0)),
            sniperScore: parseFloat((Math.random() * 100).toFixed(0)),
            liquidityLock: parseFloat((Math.random() * 100).toFixed(0)),
            clusterScore: parseFloat((Math.random() * 100).toFixed(0)),
            websiteUrl: '#',
            twitterUrl: 'https://x.com/mockuser',
            externalLink: '#',
            avatarIcon: `https://placehold.co/128x128/${Math.floor(Math.random() * 16777215).toString(16)}/FFFFFF?text=${tokenName.charAt(0)}`,
            badgeIcon: badgeIcons[i % badgeIcons.length],
        });
    }
    return data;
};

export const getMockTokenById = (id: string): TokenData => {
    // Deterministic-ish generation based on ID or just random for now
    const basePrice = Math.random() * 5 + 0.1;
    return {
        id: id,
        name: 'SPACECAT', // Fallback or derived
        symbol: 'SPACECAT',
        status: 'New Pairs',
        currentPrice: basePrice,
        lastPrice: basePrice * 0.9,
        volume24h: 109000,
        marketCap: 16200000, // 16.2K liquidity * ratio? matching image roughly
        timeSinceLaunch: '5m',
        isVerified: true,
        proTraders: 12,
        holders: 86,
        socialScore: 8.5,
        whaleScore: 7.2,
        taxScore: 0.25,
        txCount: 156,
        progressRatio: 0.8,
        change1m: 0.5,
        change5m: 2.3,
        change1h: 15.4,
        change24h: 0.29,
        change7d: 45.0,
        holderChange: 5,
        devActivity: 80,
        sniperScore: 95,
        liquidityLock: 100,
        clusterScore: 90,
        websiteUrl: '#',
        twitterUrl: '#',
        externalLink: '#',
        avatarIcon: 'https://placehold.co/32x32/0A0A0A/FFFFFF?text=S',
        badgeIcon: 'SOL'
    };
};

export interface ChartDataPoint {
    time: number;
    price: number;
    volume: number;
}

export const generateChartData = (count: number, basePrice: number): ChartDataPoint[] => {
    const data: ChartDataPoint[] = [];
    let currentPrice = basePrice;
    const now = Date.now();
    const timeStep = 1000; // 1 second intervals

    for (let i = count; i > 0; i--) {
        // Random walk
        const change = (Math.random() - 0.48) * (basePrice * 0.005); // Slight upward bias
        currentPrice += change;
        if (currentPrice < 0.000001) currentPrice = 0.000001;

        data.push({
            time: now - i * timeStep,
            price: currentPrice,
            volume: Math.random() * 1000
        });
    }
    return data;
};
