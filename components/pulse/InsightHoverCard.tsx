import React, { useState } from 'react';
import { RefreshCw, Triangle } from 'lucide-react';

interface InsightHoverCardProps {
    children: React.ReactNode;
}

const InsightHoverCard: React.FC<InsightHoverCardProps> = ({ children }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative flex items-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}

            {isHovered && (
                <div className="absolute top-full left-0 mt-2 z-50 w-[280px] bg-[#0F1419] border border-white/20 rounded-lg shadow-2xl p-4 animate-in fade-in zoom-in-95 duration-200">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-6">
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-[#1A1F26] border border-white/10 rounded text-[10px] text-white hover:bg-[#252A33] transition-colors">
                            <RefreshCw size={10} />
                            <span>Refresh</span>
                        </button>
                        <span className="px-3 py-1.5 bg-[#1A1F26] border border-white/10 rounded text-[10px] text-[--text-secondary]">
                            22m ago
                        </span>
                    </div>

                    {/* Circle Graphic */}
                    <div className="flex justify-center mb-8">
                        <div className="w-32 h-32 rounded-full border border-white/10 relative flex items-center justify-center">
                            <div className="w-24 h-24 rounded-full border border-white/5"></div>
                        </div>
                    </div>

                    {/* Footer Branding */}
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <Triangle size={20} className="text-[--text-secondary] fill-current" />
                            <span className="text-xl font-bold text-[--text-secondary] tracking-wide">AXIOM</span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-[--text-tertiary]">
                            <span>Powered by</span>
                            <span className="font-bold text-white">INSIGHTX</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InsightHoverCard;
