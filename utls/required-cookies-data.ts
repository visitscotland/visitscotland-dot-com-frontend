export const cookieCategories = Object.freeze({
    analytical: 0,
    marketing: 1,
} as const);

export type CookieCategory = typeof cookieCategories[keyof typeof cookieCategories];

const cookieValues = {
    youtube: [cookieCategories.marketing],
    embed: [cookieCategories.analytical, cookieCategories.marketing],
    google_maps: [cookieCategories.analytical, cookieCategories.marketing],
} satisfies Record<string, CookieCategory[]>;

export default cookieValues;
