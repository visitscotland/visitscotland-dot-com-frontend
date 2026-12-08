<template>
    <template v-if="id && !isPreviewMode">
        <noscript>
            <iframe
            :src="`https://www.googletagmanager.com/ns.html?id=${id}`"
            height="0"
            width="0"
            style="display:none;visibility:hidden"
            ></iframe>
        </noscript>
    </template>
</template>

<script lang="ts" setup>
import useConfigStore from '~/stores/configStore.ts';

/* eslint no-undef: 0 */
import { inject } from 'vue';

import type { Page } from '@bloomreach/spa-sdk';

const configStore = useConfigStore();

const page: Page | undefined = inject('page');

let id = '';

if (configStore.gtm) {
    id = configStore.gtm['gtm.container-id'];
}

let isPreviewMode = false;

if (page && page.isPreview()) {
    isPreviewMode = true;
}

if (id && !isPreviewMode) {
    // Nuxt 4.5 uses an import map for multi-app async chunks. Wait until Nuxt has
    // consumed that map before GTM is allowed to inject any additional scripts.
    onNuxtReady(() => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'gtm.start': new Date().getTime(),
            event: 'gtm.js',
        });

        if (!document.getElementById('vs-gtm-script')) {
            const gtmScript = document.createElement('script');

            gtmScript.id = 'vs-gtm-script';
            gtmScript.async = true;
            gtmScript.src = `/metrics/?id=${encodeURIComponent(id)}`;

            document.head.appendChild(gtmScript);
        }
    });
}

</script>
