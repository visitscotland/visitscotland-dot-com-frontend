import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { CookieCategory } from '../utls/required-cookies-data.ts';

/** One consent snapshot per Nuxt app/request, shared by late-mounted consumers. */
export const useCookieConsentStore = defineStore('cookie-consent', () => {
    const loaded = ref(false);
    const acceptedCategories = ref<CookieCategory[]>([]);
    const bypassLoaded = ref(false);
    const bypassAllowed = ref(false);
    const preview = ref(false);
    const clientReady = ref(false);

    return {
        loaded,
        acceptedCategories,
        bypassLoaded,
        bypassAllowed,
        preview,
        clientReady, 
    };
});
