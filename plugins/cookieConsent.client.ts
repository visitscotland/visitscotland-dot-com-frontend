import { useCookieConsentStore } from '~/stores/cookieConsent.ts';
import { attachCookieConsent } from '~/utls/cookie-consent.ts';
import type { ConsentSnapshot } from '~/utls/cookie-consent.ts';

export default defineNuxtPlugin({
    name: 'cookie-consent',
    dependsOn: ['pinia'],
    setup(nuxtApp) {
        const consent = useCookieConsentStore(nuxtApp.$pinia);
        let snapshot: ConsentSnapshot = {
            loaded: false,
            acceptedCategories: [],
            bypassLoaded: false,
            bypassAllowed: false, 
        };
        const dispose = attachCookieConsent(window, (next) => {
            snapshot = next;
            if (consent.clientReady) consent.$patch(next);
        });

        nuxtApp.hook('app:mounted', () => {
            consent.$patch({
                ...snapshot,
                clientReady: true, 
            });
        });
        nuxtApp.vueApp.onUnmount(dispose);
        if (import.meta.hot) import.meta.hot.dispose(dispose);
    },
});
