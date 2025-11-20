import React, { memo } from 'react';
import { History, Star, FileDown, HelpCircle, ListChecks, ChevronDown, ArrowUpDown, Volume, Bell, Keyboard, Crosshair, Zap, SlidersHorizontal } from 'lucide-react';
import { TokenData } from '../../types';
import UtilityIcon from './UtilityIcon';
import CustomPopover from '../ui/CustomPopover';

/**
 * MOLECULE: Pulse Header Bar (Title, Controls, Flash Input)
 */
const ControlsBar: React.FC<{
    onSort: (key: keyof TokenData) => void;
}> = memo(({ onSort }) => {

    const handleDisplayClick = () => {
        // Mock function for Display settings/modal
        console.log("Display settings/modal opened");
    };

    return (
        <>
            {/* Secondary Controls Bar (Below Main Nav) */}
            <div className="flex justify-start items-center h-8 border-b border-[--border-subtle] px-4 md:px-6 lg:px-8 space-x-3">
                <UtilityIcon Icon={History} tooltip="Transaction History" className="text-[--text-secondary] text-base" />
                <UtilityIcon Icon={Star} tooltip="Watchlist" className="text-[--text-secondary] text-base" />
                <UtilityIcon Icon={FileDown} tooltip="Export Data" className="text-[--text-secondary] text-base" />
            </div>

            <div className='px-4 md:px-6 lg:px-8 flex-1'>

                {/* Pulse Header Bar (Title, Display Controls, Flash Input, Filter) */}
                <div className="flex w-full justify-between items-center py-4 border-b border-[--border-subtle] mb-6">

                    {/* Left Side: Pulse Title with Logo */}
                    <div className="flex items-center space-x-3 pr-4">
                        <h1 className="text-2xl font-bold text-[--text-primary]">Pulse</h1>
                        <div className="w-8 h-8 rounded-full bg-[--background-secondary] flex items-center justify-center p-1 border border-[--primary-stroke]">
                            <img
                                src="https://placehold.co/24x24/17B9D7/FFFFFF?text=S"
                                alt="SOL Icon"
                                className="w-full h-full rounded-full"
                                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/24x24/17B9D7/FFFFFF?text=S' }}
                            />
                        </div>
                    </div>

                    {/* Right Side: Display Controls & Utility Icons */}
                    <div className="flex flex-shrink-0 items-center space-x-1.5 text-[--text-secondary]">

                        {/* Question Mark Icon */}
                        <UtilityIcon Icon={HelpCircle} tooltip="Help" className="text-[--text-tertiary] hover:text-[--text-secondary]" />

                        {/* Display Button */}
                        <div className="relative">
                            <button onClick={handleDisplayClick} className="flex items-center space-x-1 bg-[--background-secondary] text-[--text-primary] rounded-lg px-3 py-1.5 hover:bg-[--background-tertiary] transition font-bold text-sm">
                                <ListChecks size={16} />
                                <span>Display</span>
                                <ChevronDown size={14} className="ml-1 text-[--text-tertiary]" />
                            </button>
                        </div>

                        {/* Utility Icons Group (Filter/Sort related) */}
                        <UtilityIcon Icon={ArrowUpDown} tooltip="Sort Options (MC)" className="text-[--text-secondary]" onClick={() => onSort('marketCap')} />
                        <UtilityIcon Icon={Volume} tooltip="Mute Sound Effects" className="text-[--text-secondary]" />
                        <UtilityIcon Icon={Bell} tooltip="Price Alerts" className="text-[--text-secondary]" />
                        <UtilityIcon Icon={Keyboard} tooltip="Keyboard Shortcuts" className="hidden sm:flex text-[--text-secondary]" />
                        <UtilityIcon Icon={Crosshair} tooltip="Sniper Mode / Crosshair Settings" className="text-[--text-secondary]" />

                        {/* Wallet/Token Aggregation Dropdown */}
                        <div className="relative hidden lg:flex items-center rounded-lg border border-[--primary-stroke] bg-[--background-secondary] px-2 py-1 space-x-1.5 cursor-pointer hover:border-[--primary-color] transition">
                            <div className="w-4 h-4 rounded-full bg-[rgb(82,197,255)] flex items-center justify-center text-[10px] text-black font-bold">A</div>
                            <div className="w-4 h-4 rounded-full bg-[rgb(47,227,172)] flex items-center justify-center text-[10px] text-black font-bold">B</div>
                            <ChevronDown size={14} className="text-[--text-tertiary]" />
                        </div>
                    </div>
                </div>

                {/* Flash Buy & Global Filter Bar */}
                <div className="flex w-full justify-between items-center pb-6">

                    {/* Flash Buy Input Field (Fixed width for pixel match) */}
                    <div className="flex items-center space-x-2 border border-[--primary-stroke] rounded-full h-8 px-2 bg-[--background-secondary] hover:border-[--primary-color] transition max-w-full sm:max-w-xs">
                        <Zap size={16} className="text-[--primary-color]" />
                        <input
                            type="text"
                            placeholder="0.0"
                            className="bg-transparent text-sm font-mono w-12 text-[--text-primary] placeholder:text-[--text-tertiary] focus:outline-none"
                            style={{ width: '40px' }}
                        />
                        <span className="text-[--text-secondary] text-sm">SOL</span>
                        <div className="flex h-full border-l border-[--secondary-stroke] pl-2 space-x-1">
                            {['P1', 'P2', 'P3'].map(p => (
                                <button key={p} className="text-[12px] font-medium text-[--primary-color] hover:text-[--primary-color-hover] transition-colors px-1">
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Filter/Equalizer Icon on the Right */}
                    <CustomPopover content={<div>Filter Token List</div>}>
                        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[--background-secondary] transition-colors">
                            <SlidersHorizontal size={18} className="text-[--text-secondary]" />
                        </button>
                    </CustomPopover>

                </div>
            </div>
        </>
    );
});

export default ControlsBar;
