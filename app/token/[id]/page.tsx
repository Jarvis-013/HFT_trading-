import React from 'react';
import TokenDetailHeader from '@/components/pulse/token-detail/TokenDetailHeader';
import TokenDetailChart from '@/components/pulse/token-detail/TokenDetailChart';
import TokenDetailSidebar from '@/components/pulse/token-detail/TokenDetailSidebar';
import TokenDetailBottomPanel from '@/components/pulse/token-detail/TokenDetailBottomPanel';
import MainNavbar from '@/components/pulse/MainNavbar';
import ActionToolbar from '@/components/pulse/ActionToolbar';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

import { getMockTokenById } from '@/utils/mockData';

export default function TokenDetailPage({ params }: { params: { id: string } }) {
    const token = getMockTokenById(params.id);

    return (
        <main className="h-screen bg-[--background] text-[--text-primary] font-sans selection:bg-[--primary-color] selection:text-white flex flex-col overflow-hidden">
            <ErrorBoundary>
                <MainNavbar />
                <ActionToolbar />
                <TokenDetailHeader token={token} /> {/* Moved here to keep it on top */}

                <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-y-auto lg:overflow-hidden">
                    {/* The content that should scroll/flex */}
                    <div className="flex-1 flex flex-col lg:flex-row min-h-0">
                        <div className="flex-1 flex flex-col min-w-0 h-[60vh] lg:h-auto">
                            <div className="flex-1 min-h-0">
                                <TokenDetailChart token={token} />
                            </div>
                            <div className="hidden lg:block">
                                <TokenDetailBottomPanel />
                            </div>
                        </div>
                        <TokenDetailSidebar token={token} />
                    </div>

                    {/* Mobile Bottom Panel (if needed to be visible on mobile outside the main flex) */}
                    <div className="lg:hidden">
                        <TokenDetailBottomPanel />
                    </div>
                </div>
            </ErrorBoundary>
        </main>
    );
}
