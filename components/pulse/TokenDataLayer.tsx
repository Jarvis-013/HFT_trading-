import React, { useState, useMemo, useCallback, memo } from 'react';
import { TokenStatus, SortState, TokenData, AnalysisReport } from '../../types';
import { generateMockData } from '../../utils/mockData';
import { useMockWebSocket } from '../../hooks/useMockWebSocket';
import { generateAnalysis, textToSpeech } from '../../utils/api';
import MainNavbar from './MainNavbar';
import ActionToolbar from './ActionToolbar';
import TokenTabs from './TokenTabs';
import TokenColumn from './TokenColumn';
import AnalysisModal from './AnalysisModal';
import TokenFooter from './TokenFooter';

/**
 * TEMPLATE: Data Layer and Main State Management
 */
const TokenDataLayer: React.FC = memo(() => {
    // Mock initial data grouped by status
    const initialData = useMemo(() => [
        ...generateMockData(20, 'New Pairs'),
        ...generateMockData(20, 'Final Stretch'),
        ...generateMockData(20, 'Migrated'),
    ], []);

    // Custom hook for data management (simulating real-time updates)
    const { data: allTokens, isLoading, error } = useMockWebSocket(initialData);

    // --- Responsive View States ---
    const [selectedTab, setSelectedTab] = useState<TokenStatus>('New Pairs');

    // Filter tokens into their respective columns (Memoized)
    const tokensByStatus = useMemo(() => {
        return {
            'New Pairs': allTokens.filter(t => t.status === 'New Pairs'),
            'Final Stretch': allTokens.filter(t => t.status === 'Final Stretch'),
            'Migrated': allTokens.filter(t => t.status === 'Migrated'),
        };
    }, [allTokens]);

    // Global Sort State (Handles sorting across all columns)
    const [globalSortState, setGlobalSortState] = useState<SortState>({
        key: 'marketCap',
        direction: 'desc',
    });

    // State for AI Deep Dive Modal
    const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
    const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);
    const [analysisLoading, setAnalysisLoading] = useState(false);
    const [analysisToken, setAnalysisToken] = useState<TokenData | null>(null);

    // State for TTS
    const [isTTSSpeaking, setIsTTSSpeaking] = useState(false);
    const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

    // Handle sorting logic
    const handleSort = useCallback((key: keyof TokenData) => {
        setGlobalSortState(prev => ({
            key,
            direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
        }));
    }, []);

    // Handle AI Deep Dive Analysis
    const handleAIDeepDive = useCallback(async (token: TokenData) => {
        setAnalysisToken(token);
        setIsAnalysisModalOpen(true);
        setAnalysisLoading(true);
        setAnalysisReport(null);

        const report = await generateAnalysis(token);
        setAnalysisReport(report);
        setAnalysisLoading(false);
    }, []);

    // Handle TTS Prediction
    const handleTTSPredict = useCallback(async (token: TokenData) => {

        const stopAudio = (audio: HTMLAudioElement) => {
            audio.pause();
            if (audio.src) URL.revokeObjectURL(audio.src);
            setAudioElement(null);
            setIsTTSSpeaking(false);
        }

        if (isTTSSpeaking && audioElement) {
            stopAudio(audioElement);
            return;
        }

        // Stop any existing audio before playing a new one
        if (audioElement) {
            stopAudio(audioElement);
        }

        const trend = token.change24h > 10 ? 'strongly bullish' : token.change24h > 0 ? 'bullish' : 'neutral';
        const recommendation = token.change1h > 5 ? 'buy now' : token.change1h < -5 ? 'exercise caution' : 'hold';

        const ttsText = `Market analysis for ${token.name}. The long-term trend is ${trend}, and with a short-term change of ${token.change1h.toFixed(2)} percent, our recommendation is to ${recommendation}.`;

        setIsTTSSpeaking(true);
        const audioUrl = await textToSpeech(ttsText);

        if (audioUrl) {
            const audio = new Audio(audioUrl);
            setAudioElement(audio);
            audio.play();
            audio.onended = () => stopAudio(audio);
            audio.onerror = () => {
                console.error('Error playing audio. TTS might be unavailable.');
                stopAudio(audio);
            };
        } else {
            setIsTTSSpeaking(false);
            console.error('Could not generate voice alert due to API error or missing audio URL.');
        }

    }, [isTTSSpeaking, audioElement]);


    return (
        <>
            {/* Header and Controls */}
            <MainNavbar />
            <ActionToolbar />

            {/* Main Content Area */}
            <div className='px-4 md:px-6 lg:px-8 flex-1'>

                {/* Main Content Grid */}
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">

                    {/* Desktop (lg: and up): Show all three columns */}
                    <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 col-span-full bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl overflow-hidden divide-x divide-white/20">
                        {Object.entries(tokensByStatus).map(([status, tokens]) => (
                            <TokenColumn
                                key={status}
                                title={status as TokenStatus}
                                tokens={tokens}
                                sortState={globalSortState}
                                onSort={handleSort}
                                isLoading={isLoading}
                                error={error}
                                onAIDeepDive={handleAIDeepDive}
                                onTTSPredict={handleTTSPredict}
                                isTTSSpeaking={isTTSSpeaking}
                            />
                        ))}
                    </div>

                    {/* Tablet/Mobile (below lg): Show only the selected tab content */}
                    <div className="lg:hidden col-span-full bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl overflow-hidden flex flex-col h-[600px]">
                        <TokenTabs currentTab={selectedTab} onSelectTab={setSelectedTab} />
                        <div className="flex-1 overflow-hidden">
                            <TokenColumn
                                title={selectedTab}
                                tokens={tokensByStatus[selectedTab]}
                                sortState={globalSortState}
                                onSort={handleSort}
                                isLoading={isLoading}
                                error={error}
                                onAIDeepDive={handleAIDeepDive}
                                onTTSPredict={handleTTSPredict}
                                isTTSSpeaking={isTTSSpeaking}
                            />
                        </div>
                    </div>
                </main>
            </div>

            {/* AI Modal */}
            <AnalysisModal
                isOpen={isAnalysisModalOpen}
                onClose={() => setIsAnalysisModalOpen(false)}
                token={analysisToken}
                report={analysisReport}
                isLoading={analysisLoading}
            />

            {/* Footer */}
            <TokenFooter />
        </>
    );
});

export default TokenDataLayer;
