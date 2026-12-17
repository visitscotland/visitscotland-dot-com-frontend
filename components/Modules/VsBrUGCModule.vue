<template>
    <div class="vs-ugc">
        <template v-if="module.storystreamId">
            <VsBrSectionHeader
                :heading="module.title"
                :lede="module?.copy?.value"
            />

            <VsEmbedWrapper
                :cookies-loaded="cookiesLoaded"
                :cookies-allowed="cookiesAllowed"
                :no-cookies-required="true"
                :no-cookie-text="configStore.getLabel('ugc', 'ugc.no-cookies-message')"
                :error-text="configStore.getLabel('essentials.global', 'third-party-error')"
                :no-js-text="configStore.getLabel('ugc', 'ugc.no-js-message')"
                :extra-content="configStore.getLabel('ugc', 'ugc.extra-warning-content')"
                :embedded-script="`https://apps.storystream.ai/app/js/${module.storystreamId}.js`"
            >
                <template #embed-widget>
                    <div id="stry-wrapper" />
                </template>

                <template #embed-button-text>
                    {{ configStore.getLabel('essentials.global', 'cookie.link-message') }}
                </template>
            </VsEmbedWrapper>
        </template>
    </div>
</template>

<script lang="ts" setup>
import useVerifyCookies from '~/composables/useVerifyCookies.ts';
import cookieValues from '~/utls/required-cookies-data.ts';

import { VsEmbedWrapper } from '@visitscotland/component-library/components';

import VsBrSectionHeader from './VsBrSectionHeader.vue';

import useConfigStore from '~/stores/configStore.ts';

const { cookiesLoaded, cookiesAllowed } = useVerifyCookies(cookieValues.embed);


const configStore = useConfigStore();

const props = defineProps<{ module: object }>();
const module: any = props.module;

</script>
