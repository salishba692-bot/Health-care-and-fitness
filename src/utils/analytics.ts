declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const RAW_GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const VALID_GA_ID_PATTERN = /^(G|AW|DC)-[A-Z0-9]{6,16}$/i;
const GA_MEASUREMENT_ID = VALID_GA_ID_PATTERN.test(RAW_GA_ID) ? RAW_GA_ID : '';

let initialized = false;

export function initGoogleAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (!GA_MEASUREMENT_ID || initialized) return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });

  if (!document.querySelector(`script[data-ga-id="${GA_MEASUREMENT_ID}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    script.setAttribute('data-ga-id', GA_MEASUREMENT_ID);
    document.head.appendChild(script);
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID || !window.gtag) return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
}
