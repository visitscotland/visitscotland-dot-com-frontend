<template>
    <ClientOnly>
        <VsModal
            :is-video-modal="isVideoModal"
            :close-btn-text="closeBtnText"
            :modal-id="modalId"
        >
            <VsRow>
                <VsCol cols="12">
                    <VsVideo
                        :cookies-loaded="cookiesLoaded"
                        :cookies-allowed="cookiesAllowed"
                        :video-title="video.label"
                        :video-id="video.youtubeId
                            ? video.youtubeId
                            : extractYoutubeId(video.url)
                        "
                        :locale="configStore.locale"
                        :single-minute-descriptor="configStore.getLabel('video', 'video.minute-text')"
                        :plural-minute-descriptor="configStore.getLabel('video', 'video.minutes-text')"
                        :no-cookies-message="configStore.getLabel('video', 'video.no-cookies')"
                        :no-js-message="configStore.getLabel('video', 'video.no-js')"
                        :cookie-btn-text="configStore.getLabel('essentials.global', 'cookie.link-message')"
                        :error-message="configStore.getLabel('essentials.global', 'third-party-error')"
                    />
                </VsCol>
            </VsRow>
            <VsRow>
                <VsCol
                    cols="10"
                    offset="1"
                >
                    <VsBody class="mt-200">
                        <p>{{ video.teaser }}</p>
                    </VsBody>
                </VsCol>
            </VsRow>
        </VsModal>
    </ClientOnly>
</template>

<script lang="ts" setup>
import useVerifyCookies from '~/composables/useVerifyCookies.ts';
import cookieValues from '~/utls/required-cookies-data.ts';


/* eslint no-undef: 0 */

import { toRefs } from 'vue';

import {
    VsModal, VsVideo, VsRow, VsCol, VsBody,
} from '@visitscotland/component-library/components';

import useConfigStore from '~/stores/configStore.ts';

const { cookiesLoaded, cookiesAllowed } = useVerifyCookies(cookieValues.youtube);

const configStore = useConfigStore();

interface IProps {
    isVideoModal: boolean,
    closeBtnText: string,
    modalId: string,
    video: any,
};

const props = withDefaults(defineProps<IProps>(), {
    isVideoModal: false,
    closeBtnText: 'Close',
    modalId: '',
    video: {
    },
});

const {
    isVideoModal,
    closeBtnText,
    modalId,
    video,
} = toRefs(props);

</script>
