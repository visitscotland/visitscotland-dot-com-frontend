import { computed, ref } from 'vue';
import { useCookieConsentStore } from '../stores/cookieConsent.ts';
import type { CookieCategory } from '../utls/required-cookies-data.ts';

/** Derive a component's permissions from the app's shared Civic snapshot. */
export default function useVerifyCookies(categories: readonly CookieCategory[] = []) {
    const consent = useCookieConsentStore();
    const requiredCookies = ref<readonly CookieCategory[]>(categories);
    const cookiesLoaded = computed(() => consent.clientReady && (consent.preview || consent.bypassLoaded || consent.loaded));
    const cookiesAllowed = computed(() => cookiesLoaded.value && (
        consent.preview || consent.bypassAllowed || (requiredCookies.value.length > 0
            && requiredCookies.value.every((category) => consent.acceptedCategories.includes(category)))
    ));

    return {
        requiredCookies,
        cookiesAllowed,
        cookiesLoaded,
    };
}
