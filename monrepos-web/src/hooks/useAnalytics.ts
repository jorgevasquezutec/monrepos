// Hook para trackear eventos en Google Analytics

declare global {
    interface Window {
        gtag: (command: string, ...args: unknown[]) => void;
    }
}

interface EventParameters {
    [key: string]: string | number | boolean;
}

export const useAnalytics = () => {
    const trackEvent = (eventName: string, parameters: EventParameters = {}) => {
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', eventName, parameters);
        }
    };

    const trackPageView = (pagePath: string) => {
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('config', 'G-BPL0B9QZZJ', {
                page_path: pagePath,
            });
        }
    };

    return { trackEvent, trackPageView };
};
