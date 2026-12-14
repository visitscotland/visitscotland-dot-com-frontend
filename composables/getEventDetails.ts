import type { MegalinkEventDetails, MegalinkEventFields } from '~/types/types';

/**
 * Extracts seasonal event details from a megalink link.
 * If event fields are populated then the link is considered an event.
 */
const getEventDetails = (link: MegalinkEventFields): MegalinkEventDetails => {
    const tag = link.tag || '';
    const location = link.location || '';
    const dates = link.dates || '';

    return {
        isEvent: Boolean(tag || location || dates),
        tag,
        location,
        dates,
    };
};

export default getEventDetails;
