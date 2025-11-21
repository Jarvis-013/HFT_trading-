import React, { useState } from 'react';
import { TokenData } from '../../types';
import { formatLargeNumber } from '../../utils/formatters';
import { User, Globe, Send, Link as LinkIcon, Search } from 'lucide-react';

interface ImageHoverCardProps {
    token: TokenData;
    children: React.ReactNode;
}

const ImageHoverCard: React.FC<ImageHoverCardProps> = ({ token, children }) => {
    const [isHovered, setIsHovered] = useState(false);

    // Mock similar tokens data
    const similarTokens = [
        {
            id: '1',
            name: 'Aliens',
            image: 'https://placehold.co/40x40/FF0000/FFFFFF?text=A',
            time: '7mo',
            tx: '9h',
            value: 6310,
            change: -28
        },
        {
            id: '2',
            name: 'aliens',
            image: 'https://placehold.co/40x40/00FF00/FFFFFF?text=a',
            time: '1y',
            tx: '4mo',
            value: 5110,
            change: 0
        }
    ];

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}

            {isHovered && (
                <div className="absolute top-0 left-0 z-50 w-[280px] bg-[#0F1419] border border-white/20 rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    {/* Large Image Section */}
                    <div className="relative w-full aspect-square bg-black p-8 flex items-center justify-center">
                        <img
                            src={token.avatarIcon}
                            alt={token.name}
                            className="w-full h-full object-contain"
                        />
                        {/* Overlay Icons */}
                        <div className="absolute top-2 left-2 flex flex-col gap-2">
                            <button className="p-1.5 bg-black/50 rounded hover:bg-black/70 transition-colors text-white/70 hover:text-white">
                                <div className="w-4 h-4 border border-white/50 rounded-sm relative">
                                    <div className="absolute inset-0 flex items-center justify-center text-[10px]">/</div>
                                </div>
                            </button>
                            <button className="p-1.5 bg-black/50 rounded hover:bg-black/70 transition-colors text-white/70 hover:text-white">
                                <div className="w-4 h-4 border border-white/50 rounded-sm relative">
                                    <div className="absolute inset-0 flex items-center justify-center text-[10px]">\</div>
                                </div>
                            </button>
                            <button className="p-1.5 bg-black/50 rounded hover:bg-black/70 transition-colors text-white/70 hover:text-white">
                                <div className="w-4 h-4 border border-white/50 rounded-sm relative">
                                    <div className="absolute inset-0 flex items-center justify-center text-[10px]">O</div>
                                </div>
                            </button>
                        </div>

                        {/* Bottom Right Icon */}
                        <div className="absolute bottom-2 right-2">
                            <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            </div>
                        </div>
                    </div>

                    {/* Similar Tokens Section */}
                    <div className="p-3 border-t border-white/10">
                        <h4 className="text-[11px] text-[--text-tertiary] font-medium mb-2">Similar Tokens</h4>
                        <div className="space-y-2">
                            {similarTokens.map((t) => (
                                <div key={t.id} className="flex items-center justify-between bg-[#1A1F26] rounded p-2 border border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-2">
                                        <img src={t.image} alt={t.name} className="w-8 h-8 rounded object-cover" />
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[13px] font-bold text-[--text-primary]">{t.name}</span>
                                                <span className="text-[10px] text-emerald-400">{t.time}</span>
                                            </div>
                                            <div className="text-[10px] text-[--text-tertiary]">TX: {t.tx}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[12px] font-mono text-[#5B9FFF]">{formatLargeNumber(t.value)}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="px-3 pb-3 flex items-center justify-between text-[--text-tertiary]">
                        <div className="flex items-center gap-3">
                            <User size={14} className="hover:text-white cursor-pointer" />
                            <Globe size={14} className="hover:text-white cursor-pointer" />
                            <Send size={14} className="hover:text-white cursor-pointer" />
                            <LinkIcon size={14} className="hover:text-white cursor-pointer" />
                            <Search size={14} className="hover:text-white cursor-pointer" />
                        </div>
                        <div className="flex items-center gap-2 text-[10px]">
                            <div className="flex items-center gap-1 text-red-400">
                                <User size={10} />
                                <span>28%</span>
                            </div>
                            <div className="flex items-center gap-1 text-emerald-400">
                                <div className="w-2 h-2 rounded-full border border-emerald-400"></div>
                                <span>0%</span>
                            </div>
                            <div className="flex items-center gap-1 text-[#5B9FFF]">
                                <div className="w-2 h-2 rounded-full bg-[#5B9FFF]"></div>
                                <span>21h</span>
                            </div>
                            <div className="flex items-center gap-1 text-emerald-400">
                                <div className="w-2 h-2 border border-emerald-400 rounded-full flex items-center justify-center text-[6px]">+</div>
                                <span>0%</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageHoverCard;
