declare global {
  interface Window {
    gtag: (command: string, targetId: string, config?: Record<string, string | number | boolean>) => void;
  }
}

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const trackEvent = (action: string, parameters?: Record<string, string | number | boolean>) => {
  if (!GA_TRACKING_ID || typeof window === 'undefined') return;
  
  try {
    window.gtag('event', action, {
      ...parameters,
      send_to: GA_TRACKING_ID,
    });
  } catch (error) {
    console.error('Analytics tracking error:', error);
  }
};

export const trackPageView = (url: string) => {
  if (!GA_TRACKING_ID || typeof window === 'undefined') return;
  
  try {
    window.gtag('config', GA_TRACKING_ID, {
      page_location: url,
    });
  } catch (error) {
    console.error('Analytics page view error:', error);
  }
};

// Event tracking functions
export const events = {
  bookConsult: (source?: string) => trackEvent('book_consult', source ? { source } : {}),
  submitContact: () => trackEvent('submit_contact'),
  ctaClick: (cta_name: string, location?: string) => trackEvent('cta_click', location ? { cta_name, location } : { cta_name }),
  viewClients: () => trackEvent('view_clients'),
  languageSwitch: (from_language: string, to_language: string) => trackEvent('language_switch', { from_language, to_language }),
  sectionView: (section_name: string) => trackEvent('section_view', { section_name }),
};