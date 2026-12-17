import type { CivicCookieControl } from '../utls/cookie-consent.ts';

export {};

declare global {
    interface Window {
        bypassCookiesLoaded?: boolean;
        bypassCookiesRequired?: boolean;
        CookieControl?: CivicCookieControl;
        dataLayer?: unknown[];
    }
}
