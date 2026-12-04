import { cookieCategories } from '../utls/required-cookies-data.ts';
import type { CookieCategory } from '../utls/required-cookies-data.ts';

export interface CivicCookieControl {
    getCategoryConsent: (category: CookieCategory) => boolean;
    open: () => void;
}

export interface ConsentSnapshot {
    loaded: boolean;
    acceptedCategories: CookieCategory[];
    bypassLoaded: boolean;
    bypassAllowed: boolean;
}

type DataLayerEntry = { event?: string; value?: { event?: string } };
type ConsentWindow = Window & {
    CookieControl?: CivicCookieControl;
    dataLayer?: unknown[];
    bypassCookiesLoaded?: boolean;
    bypassCookiesRequired?: boolean;
};

/** App-level bridge; installed once, independently of page component lifetimes. */
export function attachCookieConsent(target: ConsentWindow, update: (state: ConsentSnapshot) => void) {
    let disposed = false;

    const timers = new Set<ReturnType<typeof setTimeout>>();

    const refresh = () => {
        const control = target.CookieControl;
        const acceptedCategories = Object.values(cookieCategories).filter((category) => {
            try {
                return control?.getCategoryConsent(category) === true;
            } catch {
                return false;
            }
        });
        update({
            loaded: typeof control?.getCategoryConsent === 'function',
            bypassLoaded: target.bypassCookiesLoaded === true,
            bypassAllowed: target.bypassCookiesRequired === true,
            acceptedCategories, 
        });
    };

    // Civic can push its event before it has finished updating its API state.
    const scheduleRefresh = () => {
        if (disposed) return;
        const timer = setTimeout(() => {
            timers.delete(timer);
            if (!disposed) refresh();
        }, 0);
        timers.add(timer);
    };

    const checkEntry = (entry: unknown) => {
        const data = entry as DataLayerEntry | null;
        const event = data?.event ?? data?.value?.event;
        if (event === 'cookie_permission_loaded' || event === 'cookie_permission_changed') scheduleRefresh();
    };

    const openPreferences = () => target.CookieControl?.open();

    // Preserve the familiar console overrides, with reactive updates on assignment.
    const overrides = ['bypassCookiesLoaded', 'bypassCookiesRequired'] as const;
    const descriptors = overrides.map((key) => Object.getOwnPropertyDescriptor(target, key));
    const values = overrides.map((key) => target[key]);
    overrides.forEach((key, index) => {
        if (descriptors[index]?.configurable === false) return;
        Object.defineProperty(target, key, {
            configurable: true,
            get: () => values[index],
            set: (value: boolean) => {
                values[index] = value;
                scheduleRefresh();
            },
        });
    });

    target.addEventListener('cookieManagerLoaded', scheduleRefresh);
    target.addEventListener('cookiesUpdated', scheduleRefresh);
    target.addEventListener('vs:open-cookie-preferences', openPreferences);

    const dataLayer = target.dataLayer ??= [];
    const originalPush = dataLayer.push;
    const push: typeof dataLayer.push = function(this: unknown[], ...entries) {
        const result = originalPush.apply(this, entries);
        entries.forEach(checkEntry);
        return result;
    };
    dataLayer.push = push;
    dataLayer.forEach(checkEntry);
    refresh();

    return () => {
        disposed = true;
        timers.forEach(clearTimeout);
        target.removeEventListener('cookieManagerLoaded', scheduleRefresh);
        target.removeEventListener('cookiesUpdated', scheduleRefresh);
        target.removeEventListener('vs:open-cookie-preferences', openPreferences);
        // Do not overwrite a newer wrapper installed by GTM.
        if (dataLayer.push === push) dataLayer.push = originalPush;
        overrides.forEach((key, index) => {
            if (descriptors[index]?.configurable === false) return;
            if (descriptors[index]) Object.defineProperty(target, key, descriptors[index]!);
            else {
                Reflect.deleteProperty(target, key);
                if (values[index] !== undefined) target[key] = values[index];
            }
        });
    };
}
