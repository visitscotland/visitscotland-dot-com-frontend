<template>
    <!-- awaiting design confirmation as of 2024-06-12 -->
    <div
        v-if="event.isEvent"
        class="vs-br-megalink-event-details mb-050"
        data-test="vs-br-megalink-event-details"
    >
        <div
            v-if="event.dates || event.tag"
            class="d-flex flex-wrap"
        >
            <VsBadge
                v-if="event.dates"
                class="me-050 mb-050"
                variant="information"
            >
                {{ event.dates }}
            </VsBadge>

            <VsBadge
                v-if="event.tag"
                class="me-050 mb-050"
                variant="highlight"
            >
                {{ event.tag }}
            </VsBadge>
        </div>

        <div
            v-if="event.location"
            class="d-flex align-items-start"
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
                {{ event.location }}
            </VsDetail>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {
    VsBadge,
    VsDetail,
    VsIcon,
} from '@visitscotland/component-library/components';

import type { MegalinkEventDetails } from '~/types/types';

defineProps<{ event: MegalinkEventDetails }>();
</script>
