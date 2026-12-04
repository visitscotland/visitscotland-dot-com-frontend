<template>
    <!--
        Seasonal event card, used for megalink links that carry event details. Layout follows the
        event cards in VsBrSearchResults: badge over the image, location and external link icon in
        the footer.
    -->
    <VsCard
        card-style="outlined"
        data-test="vs-br-event-card"
    >
        <template #vs-card-header>
            <div class="position-relative">
                <VsImg
                    :src="image"
                    class="w-100 aspect-ratio-3-2 rounded-1 object-fit-cover img-zoom-on-hover"
                />
                <div
                    v-if="event.tag"
                    class="position-absolute top-0 start-0 mt-075 ms-075"
                >
                    <VsBadge variant="highlight">
                        {{ event.tag }}
                    </VsBadge>
                </div>
            </div>
        </template>

        <template #vs-card-body>
            <div class="px-075">
                <VsHeading
                    level="3"
                    heading-style="heading-xs"
                >
                    <VsLink
                        :href="link"
                        class="stretched-link"
                        variant="secondary"
                        :no-visited-styles="true"
                    >
                        {{ label }}
                    </VsLink>
                </VsHeading>

                <VsBody>
                    <p class="truncate-2-lines">
                        {{ teaser }}
                    </p>
                </VsBody>

                <div
                    v-if="event.dates"
                    class="d-flex align-items-start mt-100"
                >
                    <VsIcon
                        class="me-050"
                        icon="fa-regular fa-calendar-range"
                        size="sm"
                        variant="highlight"
                    />
                    <VsDetail
                        color="tertiary"
                        no-margins
                    >
                        {{ event.dates }}
                    </VsDetail>
                </div>
            </div>
        </template>

        <template #vs-card-footer>
            <div class="d-flex justify-content-end align-items-end mt-050 mb-075 px-075">
                <div
                    v-if="event.location"
                    class="d-flex align-items-start flex-grow-1"
                >
                    <VsIcon
                        class="me-050"
                        icon="fa-solid fa-location-dot"
                        size="sm"
                        variant="highlight"
                    />
                    <VsDetail
                        color="tertiary"
                        no-margins
                    >
                        <!-- TODO: the "Various venues:" prefix should come from the backend, so it can be translated. -->
                        Various venues: {{ event.location }}
                    </VsDetail>
                </div>

                <div>
                    <VsIcon
                        v-if="isExternal"
                        icon="vs-icon-control-external-link"
                        size="sm"
                        variant="highlight"
                    />
                </div>
            </div>
        </template>
    </VsCard>
</template>

<script lang="ts" setup>
import {
    VsBadge,
    VsBody,
    VsCard,
    VsDetail,
    VsHeading,
    VsIcon,
    VsImg,
    VsLink,
} from '@visitscotland/component-library/components';

import type { MegalinkEventDetails } from '~/types/types';

defineProps<{
    image?: string;
    link: string;
    label: string;
    teaser?: string;
    event: MegalinkEventDetails;
    isExternal?: boolean;
}>();
</script>
