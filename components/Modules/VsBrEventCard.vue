<template>
    <!--
        Seasonal event card, used for megalink links that carry event details. Layout follows the
        event cards in VsBrSearchResults: badge over the image, location and external link icon in
        the footer.
    -->
    <VsCard
        card-style="outlined"
        class="rounded-2"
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
                    <VsBadge
                        class="rounded-1"
                        variant="highlight"
                    >
                        {{ event.tag }}
                    </VsBadge>
                </div>
            </div>
        </template>

        <template #vs-card-body>
            <div class="px-075">
                <VsHeading
                    class="vs-br-event-card__title mb-050"
                    level="3"
                    heading-style="heading-xxs"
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

                <VsDetail
                    class="vs-br-event-card__teaser"
                    size="small"
                    color="secondary"
                    no-margins
                >
                    {{ teaser }}
                </VsDetail>
            </div>
        </template>

        <template #vs-card-footer>
            <div class="mt-100 mb-075 px-075">
                <div
                    v-if="event.dates"
                    class="d-flex align-items-start mb-075"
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

                <div class="d-flex justify-content-end align-items-end">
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
            </div>
        </template>
    </VsCard>
</template>

<script lang="ts" setup>
import {
    VsBadge,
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

<style lang="scss">
    // Figma "Heading/XXS": heading-style="heading-xxs" provides the size, weight and line height.
    // Letter spacing isn't covered by the library, so it's set here.
    .vs-heading.vs-br-event-card__title {
        letter-spacing: -0.2px;
    }
    .vs-detail.vs-br-event-card__teaser {
        line-height: 1.5;
        letter-spacing: 0.14px;
    }
</style>
