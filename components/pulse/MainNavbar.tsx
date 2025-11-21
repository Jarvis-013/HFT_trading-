'use client';

import React, { useMemo, memo } from 'react';
import { Search, ChevronDown, Star, Bell, Wallet, User } from 'lucide-react';
import { useDisabledNavigation } from '../../hooks/useDisabledNavigation';

/**
 * ORGANISM: Main Navigation Bar
 */
const MainNavbar: React.FC = memo(() => {
    const navItems = useMemo(() => ['Discover', 'Pulse', 'Trackers', 'Perpetuals', 'Yield', 'Vision', 'Portfolio', 'Rewards'], []);
    const activeItem = 'Pulse';
    const handleNavClick = useDisabledNavigation();

    return (
        <nav className="flex justify-between items-center py-3 px-4 md:px-6 lg:px-8 border-b border-white/20 sticky top-0 bg-[--background] z-40">
            <div className="flex items-center space-x-4 text-sm font-medium flex-1 min-w-0">
                {/* Logo/Title */}
                <button onClick={handleNavClick('/')} className="text-xl font-bold text-[--primary-color] hover:opacity-80 transition-opacity">▲</button>

                {/* Main Nav Items (Hidden on mobile) */}
                <div className='hidden md:flex items-center space-x-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] min-w-0'>
                    {navItems.map(item => (
                        <button
                            key={item}
                            onClick={handleNavClick(`/${item.toLowerCase()}`)}
                            className={`flex-shrink-0 hover:text-[--primary-color] transition py-1 text-[14px] font-medium ${item === activeItem
                                ? 'text-[--primary-color] border-b-2 border-[--primary-color] py-1'
                                : 'text-[--text-secondary]'}`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            {/* RIGHT SIDE NAVBAR (Pixel-Perfect Replica & Responsive) */}
            <div className="flex items-center space-x-1.5 flex-shrink-0">

                {/* 1. Search Button */}
                <button onClick={handleNavClick('search')} className="w-10 h-10 flex items-center justify-center rounded-full bg-[--background-secondary] border border-[--primary-stroke] hover:border-[--primary-color] transition">
                    <Search size={20} className="text-[--text-secondary]" />
                </button>

                {/* 2. SOL Dropdown (Responsive: Always visible) */}
                <div className="relative flex items-center rounded-full border border-[--primary-stroke] bg-[--background-secondary] p-1.5 hover:border-[--primary-color] transition cursor-pointer" onClick={handleNavClick('network-selector')}>
                    <div className="w-6 h-6 rounded-full mr-1 flex items-center justify-center overflow-hidden">
                        <img
                            src="https://placehold.co/24x24/17B9D7/FFFFFF?text=S"
                            alt="SOL Icon"
                            className="w-full h-full rounded-full"
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/24x24/17B9D7/FFFFFF?text=S' }}
                        />
                    </div>
                    <select className="appearance-none bg-transparent text-[--text-primary] text-sm font-medium pr-6 focus:outline-none cursor-pointer pointer-events-none">
                        <option>SOL</option>
                        <option>ETH</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[--text-secondary] pointer-events-none" />
                </div>

                {/* 3. Deposit Button (Responsive: Always visible) */}
                <button onClick={handleNavClick('deposit')} className="bg-[--primary-color] hover:bg-[--primary-color-hover] text-[--background] px-4 py-2 rounded-full font-bold transition-colors text-sm">
                    Deposit
                </button>

                {/* 4. Star/Watchlist Button (Hidden on small screens) */}
                <button onClick={handleNavClick('watchlist')} className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full bg-[--background-secondary] border border-[--primary-stroke] hover:border-[--primary-color] transition">
                    <Star size={20} className="text-[--text-secondary]" />
                </button>

                {/* 5. Bell/Notifications Button (Hidden on small screens) */}
                <button onClick={handleNavClick('notifications')} className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full bg-[--background-secondary] border border-[--primary-stroke] hover:border-[--primary-color] transition">
                    <Bell size={20} className="text-[--text-secondary]" />
                </button>

                {/* 6. Wallet/Balance Display (Responsive: Primary balance always visible) */}
                <button onClick={handleNavClick('wallet-details')} className="flex items-center bg-[--background-secondary] border border-[--primary-stroke] rounded-full px-3 py-1.5 space-x-1.5 hover:border-[--primary-color] transition">
                    {/* Wallet Icon and Primary Balance */}
                    <div className="flex items-center space-x-1">
                        <Wallet size={18} className="text-[--text-secondary]" />
                        <span className="text-[--text-primary] font-mono">0</span>
                    </div>

                    {/* Secondary Token Balance and Dropdown (Hidden on mobile/tablet) */}
                    <div className="hidden lg:flex items-center space-x-1.5 border-l border-[--secondary-stroke] pl-2">
                        <div className="w-4 h-4 rounded-full bg-[rgb(82,197,255)] flex items-center justify-center text-[10px] text-black font-bold">A</div>
                        <span className="text-[--text-primary] font-mono">0</span>
                        <ChevronDown size={14} className="text-[--text-secondary]" />
                    </div>
                </button>

                {/* 7. Profile Icon (Responsive: Always visible) */}
                <button onClick={handleNavClick('profile')} className="w-10 h-10 flex items-center justify-center rounded-full bg-[--background-secondary] border border-[--primary-stroke] hover:border-[--primary-color] transition">
                    <User size={20} className="text-[--text-secondary]" />
                </button>
            </div>
        </nav>
    );
});

export default MainNavbar;
