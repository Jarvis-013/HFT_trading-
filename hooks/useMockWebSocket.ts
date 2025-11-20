import { useState, useEffect } from 'react';
import { TokenData } from '../types';

/**
 * Custom hook to simulate real-time WebSocket price updates.
 */
export const useMockWebSocket = (initialData: TokenData[]) => {
    const [data, setData] = useState(initialData);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Initial load simulation
        const initialLoadTimer = setTimeout(() => {
            setIsLoading(false);
            // Simulate a case where loading sometimes fails
            if (Math.random() > 0.95) {
                setError("Failed to connect to the data feed.");
            }
        }, 1500);

        // Simulate real-time price updates every second
        const updateInterval = setInterval(() => {
            setData(prevData =>
                prevData.map(token => {
                    const newPrice = token.currentPrice + (Math.random() * 0.01 - 0.005) * (token.currentPrice / 10);
                    const newMarketCap = token.marketCap + (Math.random() * 1000 - 500);

                    return {
                        ...token,
                        lastPrice: token.currentPrice,
                        currentPrice: parseFloat(newPrice.toFixed(4)),
                        // Increase volatility for dynamic reordering demo
                        marketCap: Math.max(1000, newMarketCap + (Math.random() * 50000 - 25000)),
                    };
                })
            );
        }, 3000); // Update every 3 seconds for a very calm effect

        return () => {
            clearTimeout(initialLoadTimer);
            clearInterval(updateInterval);
        };
    }, []);

    return { data, isLoading, error };
};
