import { useCallback } from 'react';

/**
 * Hook to handle clicks on buttons that should have redirection but are currently disabled.
 * Logs the intended action/path and prevents default behavior.
 */
export const useDisabledNavigation = () => {
    const handleNavClick = useCallback((pathOrAction: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        console.log(`[Navigation Disabled] User clicked to navigate to: ${pathOrAction}`);
        // Optional: alert(`Navigation to ${pathOrAction} is currently disabled.`);
    }, []);

    return handleNavClick;
};
