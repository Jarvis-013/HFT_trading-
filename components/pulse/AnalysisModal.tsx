import React, { memo } from 'react';
import { Aperture, X, Loader2 } from 'lucide-react';
import { TokenData, AnalysisReport } from '../../types';

/**
 * ORGANISM: Analysis Modal
 */
const AnalysisModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    token: TokenData | null;
    report: AnalysisReport | null;
    isLoading: boolean;
}> = memo(({ isOpen, onClose, token, report, isLoading }) => {
    if (!isOpen || !token) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-[--background-secondary] p-6 rounded-xl shadow-2xl w-full max-w-2xl border border-[--primary-color]/50">
                <div className="flex justify-between items-start mb-4 border-b border-[--border-subtle] pb-3">
                    <h3 className="text-xl font-bold text-[--text-primary] flex items-center space-x-2">
                        <Aperture size={20} className='text-[--primary-yellow]' />
                        <span>AI Deep Dive: {token.name} ({token.symbol})</span>
                    </h3>
                    <button onClick={onClose} className="text-[--text-secondary] hover:text-[--text-primary] transition">
                        <X size={24} />
                    </button>
                </div>

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-40 space-y-4">
                        <Loader2 size={32} className="animate-spin text-[--primary-color]" />
                        <p className="text-[--text-secondary]">Generating real-time market analysis...</p>
                    </div>
                ) : report ? (
                    <div className='space-y-4'>
                        <div className='p-3 rounded-lg border border-[--border-subtle]'>
                            <span className={`text-sm font-semibold p-1 rounded ${report.sentiment === 'Bullish' ? 'bg-[--increase]/20 text-[--increase]' : report.sentiment === 'Bearish' ? 'bg-[--decrease]/20 text-[--decrease]' : 'bg-[--text-tertiary]/20 text-[--text-tertiary]'}`}>
                                Sentiment: {report.sentiment}
                            </span>
                            <p className="text-[--text-secondary] mt-3 text-sm leading-relaxed">{report.keyFindings}</p>
                        </div>

                        {report.sources.length > 0 && (
                            <div className='pt-2 border-t border-[--border-subtle]'>
                                <p className='text-xs font-medium text-[--text-tertiary] mb-1'>Sources Used:</p>
                                <ul className='space-y-0.5 text-xs'>
                                    {report.sources.map((source, index) => (
                                        <li key={index} className='truncate'>
                                            <a href={source.uri} target="_blank" rel="noopener noreferrer" className='text-[--primary-light-blue] hover:underline'>
                                                {source.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ) : (
                    <p className="text-[--primary-red]">Error loading report. Please try again.</p>
                )}

                <div className="flex justify-end pt-4">
                    <button
                        onClick={onClose}
                        className="bg-[--primary-color] text-[--background] px-4 py-2 rounded-lg hover:bg-[--primary-color-hover] transition-colors font-bold"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
});

export default AnalysisModal;
