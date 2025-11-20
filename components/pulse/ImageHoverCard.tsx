import React, { useState } from 'react';
import { TokenData } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { Copy } from 'lucide-react';

interface ImageHoverCardProps {
    token: TokenData;
    children: React.ReactNode;
}

const ImageHoverCard: React.FC<ImageHoverCardProps> = ({ token, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Mock data for reused tokens
    const reusedTokens = [
        { name: 'Action', time: '5mo', txTime: '5mo', val: '3.72K', icon: token.avatarIcon },
        { name: 'Action', time: '4mo', txTime: '4mo', val: '3.72K', icon: token.avatarIcon },
    ];

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            {children}

            {isOpen && (
                <div className="absolute z-50 left-full top-0 ml-4 w-[280px] bg-[#151515] border border-[--border-subtle] rounded-xl shadow-2xl p-3 animate-in fade-in-20 duration-200">
                    {/* Large Image */}
                    <div className="w-full aspect-square rounded-lg overflow-hidden mb-3 border border-[--border-subtle]">
                        <img
                            src={token.avatarIcon}
                            alt={token.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Header */}
                    <div className="text-[--text-tertiary] text-xs mb-2 font-medium">
                        Reused Image Tokens (72)
                    </div>

                    {/* List */}
                    <div className="flex flex-col space-y-2">
                        {reusedTokens.map((item, index) => (
                            <div key={index} className="bg-[--background-tertiary] rounded-lg p-2 flex items-center justify-between border border-[--border-subtle]">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded overflow-hidden bg-black">
                                        <img src={item.icon} alt="" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex items-center space-x-1">
                                            <span className="text-[--text-primary] text-xs font-bold">{item.name}</span>
                                            <span className="text-[--text-tertiary] text-[10px]">{item.time}</span>
                                        </div>
                                        <div className="text-[--text-tertiary] text-[10px]">
                                            TX: {item.txTime}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-[--primary-light-blue] text-xs font-mono">
                                    {item.val}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageHoverCard;
