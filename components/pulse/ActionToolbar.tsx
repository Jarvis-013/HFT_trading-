'use client';

import React, { memo } from 'react';
import {
    Settings,
    Star,
    Activity,
    HelpCircle,
    List,
    ChevronDown,
    Bookmark,
    Keyboard,
    Volume2,
    Crosshair,
    Wallet,
    Box
} from 'lucide-react';
import { useDisabledNavigation } from '../../hooks/useDisabledNavigation';

/**
 * MOLECULE: Action Toolbar
 * Displays the secondary navigation/action bar below the main navbar.
 * Matches the reference image with a thin top bar and a main action bar.
 */
const ActionToolbar: React.FC = memo(() => {
    const handleNavClick = useDisabledNavigation();

    return (
        <div className="flex flex-col w-full bg-[--background]">
            {/* Top Thin Bar */}
            <div className="flex items-center px-4 md:px-6 lg:px-8 py-1 border-b border-white/20 text-[--text-secondary]">
                <button onClick={handleNavClick('settings')} className="hover:text-[--text-primary] transition-colors pr-4 border-r border-white/20">
                    <Settings size={14} />
                </button>
                <button onClick={handleNavClick('favorites')} className="hover:text-[--text-primary] transition-colors px-4 border-r border-white/20">
                    <Star size={14} />
                </button>
                <button onClick={handleNavClick('activity')} className="hover:text-[--text-primary] transition-colors px-4 border-r border-white/20">
                    <Activity size={14} />
                </button>
            </div>

            {/* Main Action Bar */}
            <div className="flex justify-between items-center px-4 md:px-6 lg:px-8 py-3 border-b border-white/20">
                {/* Left Side: Title and Icons */}
                <div className="flex items-center space-x-4">
                    <h1 className="text-xl font-bold text-[--text-primary] cursor-default">Pulse</h1>

                    {/* S Logo (Mock) */}
                    <button onClick={handleNavClick('s-logo')} className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold hover:opacity-80 transition-opacity">
                        S
                    </button>

                    {/* Yellow Cube Icon */}
                    <button onClick={handleNavClick('cube-icon')} className="text-yellow-500 hover:text-yellow-400 transition-colors">
                        <Box size={20} className="fill-current" />
                    </button>
                </div>

                {/* Right Side: Controls */}
                <div className="flex items-center space-x-3 text-[--text-secondary]">
                    {/* Help */}
                    <button onClick={handleNavClick('help')} className="hover:text-[--text-primary] transition-colors">
                        <HelpCircle size={18} />
                    </button>

                    {/* Display Dropdown */}
                    <button onClick={handleNavClick('display-settings')} className="flex items-center space-x-1 bg-[--background-secondary] px-3 py-1.5 rounded-lg hover:bg-[--background-tertiary] transition-colors text-[--text-primary] text-sm font-medium">
                        <List size={16} />
                        <span>Display</span>
                        <ChevronDown size={14} />
                    </button>

                    {/* Vertical Separator */}
                    <div className="h-6 w-px bg-white/20"></div>

                    {/* Icons Group */}
                    <div className="flex items-center space-x-3 px-2">
                        <button onClick={handleNavClick('bookmarks')} className="hover:text-[--text-primary] transition-colors">
                            <Bookmark size={18} />
                        </button>
                        <button onClick={handleNavClick('shortcuts')} className="hover:text-[--text-primary] transition-colors">
                            <Keyboard size={18} />
                        </button>
                        <button onClick={handleNavClick('sound')} className="hover:text-[--text-primary] transition-colors">
                            <Volume2 size={18} />
                        </button>
                        <button onClick={handleNavClick('focus-mode')} className="hover:text-[--text-primary] transition-colors">
                            <Crosshair size={18} />
                        </button>
                    </div>

                    {/* Wallet/User Dropdown */}
                    <button onClick={handleNavClick('wallet-dropdown')} className="flex items-center space-x-2 bg-[--background-secondary] border border-[--border-subtle] px-3 py-1.5 rounded-full hover:border-[--primary-color] transition-colors text-sm">
                        <Wallet size={14} />
                        <span className="font-mono text-[--text-primary]">1</span>
                        <div className="w-[1px] h-3 bg-[--border-subtle] mx-1"></div>
                        <span className="text-[--primary-color] font-bold">S</span>
                        <span className="font-mono text-[--text-primary]">0</span>
                        <ChevronDown size={14} className="ml-1" />
                    </button>
                </div>
            </div>
        </div>
    );
});

export default ActionToolbar;
