import React, { useMemo, memo } from 'react';
import { Wallet, Twitter, Activity, BarChart3, ChevronDown, LayoutGrid, Bell, Palette, Settings } from 'lucide-react';
import CustomPopover from '../ui/CustomPopover';
import UtilityIcon from './UtilityIcon';
import { useDisabledNavigation } from '../../hooks/useDisabledNavigation';

/**
 * MOLECULE: Footer Bar
 */
const TokenFooter: React.FC = memo(() => {
    const handleNavClick = useDisabledNavigation();

    // Mock footer ticker items
    const tickerItems = useMemo(() => [
        { symbol: 'BTC', price: 91900, isUp: true, icon: 'https://placehold.co/16x16/F7931A/FFFFFF?text=B' },
        { symbol: 'ETH', price: 3025, isUp: false, icon: 'https://placehold.co/16x16/497493/FFFFFF?text=E' },
        { symbol: 'SOL', price: 143, isUp: true, icon: 'https://placehold.co/16x16/14F195/000000?text=S' },
    ], []);

    return (
        <footer className="w-full border-t border-white/20 bg-[--background-secondary] h-10 flex items-center justify-between px-4 md:px-6 lg:px-8 sticky bottom-0 z-40">

            {/* Left Side: Preset/Wallet/Social Buttons */}
            <div className='flex items-center space-x-3'>
                {/* PRESET 1 Button */}
                <button onClick={handleNavClick('preset-1')} className='bg-[--primary-color]/20 text-[--primary-color] text-xs font-bold px-2 py-1 rounded hover:bg-[--primary-color]/30 transition-colors hidden sm:flex'>
                    PRESET 1
                </button>
                <div className='w-[1px] h-6 bg-[--primary-stroke] hidden sm:block'></div>

                {/* Utility Buttons */}
                <div className='flex items-center space-x-3'>
                    {/* Mock Wallet Button */}
                    <CustomPopover content={<div>View Wallet Balances</div>}>
                        <button onClick={handleNavClick('wallet-view')} className='flex items-center space-x-1 text-[--text-secondary] text-sm hover:text-[--text-primary] transition-colors'>
                            <Wallet size={16} />
                            <span className='hidden lg:block'>Wallet</span>
                        </button>
                    </CustomPopover>

                    {/* Mock Twitter Button */}
                    <CustomPopover content={<div>Twitter/Social Analytics</div>}>
                        <button onClick={handleNavClick('twitter-analytics')} className='flex items-center space-x-1 text-[--text-secondary] text-sm hover:text-[--text-primary] transition-colors'>
                            <Twitter size={16} />
                            <span className='hidden lg:block'>Twitter</span>
                        </button>
                    </CustomPopover>

                    {/* Mock Pulse Button */}
                    <CustomPopover content={<div>Go to Pulse</div>}>
                        <button onClick={handleNavClick('pulse-view')} className='flex items-center space-x-1 text-[--primary-color] text-sm font-bold transition-colors'>
                            <Activity size={16} />
                            <span className='hidden lg:block'>Pulse</span>
                        </button>
                    </CustomPopover>

                    {/* Mock PnL Button */}
                    <CustomPopover content={<div>Profit and Loss</div>}>
                        <button onClick={handleNavClick('pnl-view')} className='flex items-center space-x-1 text-[--text-secondary] text-sm hover:text-[--text-primary] transition-colors'>
                            <BarChart3 size={16} />
                            <span className='hidden lg:block'>PnL</span>
                        </button>
                    </CustomPopover>
                </div>
            </div>

            {/* Center: Ticker Tape (Hidden on Mobile) */}
            <div className='hidden md:flex flex-1 mx-4 max-w-lg overflow-hidden h-full items-center relative'>
                <div className='flex whitespace-nowrap animate-ticker'>
                    {/* Duplicate items for infinite loop effect */}
                    {Array(5).fill(tickerItems).flat().map((item, index) => (
                        <div key={index} className='flex items-center space-x-3 pr-6 text-sm flex-shrink-0 cursor-pointer hover:opacity-80' onClick={handleNavClick(`ticker-${item.symbol}`)}>
                            <img src={item.icon} alt={item.symbol} className='w-4 h-4' />
                            <span className='text-[--text-secondary]'>{item.symbol}</span>
                            <span className={`font-mono ${item.isUp ? 'text-[--increase]' : 'text-[--decrease]'}`}>
                                ${item.price}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Side: Price Ticker, Connection Status, Global/Settings */}
            <div className='flex items-center space-x-3'>

                {/* Mock Price Ticker (Hidden on Mobile, simplified on Tablet) */}
                <div className='flex items-center space-x-2 text-sm cursor-pointer hover:opacity-80' onClick={handleNavClick('sol-price')}>
                    <img src="https://placehold.co/16x16/14F195/000000?text=S" alt="SOL" className='w-4 h-4 hidden sm:block' />
                    <span className='text-[--text-secondary] font-mono'>$143.52</span>
                </div>

                {/* Connection Status */}
                <div className='flex items-center space-x-1 text-[--increase] text-xs font-medium border border-[--increase]/30 bg-[--increase]/10 px-2 py-0.5 rounded-full cursor-help' title="Connection Stable">
                    <div className='w-2 h-2 bg-[--increase] rounded-full'></div>
                    <span>Connection is stable</span>
                </div>

                {/* Global Dropdown */}
                <div className="relative">
                    <button onClick={handleNavClick('global-settings')} className="flex items-center space-x-1 text-[--text-secondary] text-xs font-medium px-1 rounded hover:bg-[--background-tertiary] transition">
                        <span>GLOBAL</span>
                        <ChevronDown size={14} />
                    </button>
                </div>

                {/* Settings Icons */}
                <div className='flex items-center space-x-1.5'>
                    <button onClick={handleNavClick('layout-settings')} className="text-[--text-secondary] hover:text-[--text-primary] transition-colors"><LayoutGrid size={16} /></button>
                    <button onClick={handleNavClick('alerts')} className="text-[--text-secondary] hover:text-[--text-primary] transition-colors"><Bell size={16} /></button>
                    <button onClick={handleNavClick('theme')} className="text-[--text-secondary] hover:text-[--text-primary] transition-colors"><Palette size={16} /></button>
                    <button onClick={handleNavClick('settings')} className="text-[--text-secondary] hover:text-[--text-primary] transition-colors"><Settings size={16} /></button>
                </div>

            </div>

        </footer>
    );
});

export default TokenFooter;
