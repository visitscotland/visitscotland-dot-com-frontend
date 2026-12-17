<template>
    <div
        v-if="configStore.searchDmsBased"
        id="cludo-search-results"
        class="cludo-search-results"
    >
        <div class="cludo-search-results__layout mb-300 mb-md-500">
            <VsEmbedWrapper
                :cookies-loaded="cookiesLoaded"
                :cookies-allowed="cookiesAllowed"
                no-cookies-required
                no-cookie-text="You need cookies enabled to view this content"
                :error-text="configStore.getLabel('essentials.global', 'third-party-error')"
                :no-js-text="configStore.getLabel('search', 'no-js')"
            >
                <template #embed-widget>
                    <div class="row">
                        <div class="col-12 col-lg-10 offset-lg-1 mb-100 mb-lg-200">
                            <div class="cludo-search-results__search-result-count search-result-count" role="status" />
                            <div class="cludo-search-results__did-you-mean search-did-you-mean" role="Complementary" />
                            <div class="cludo-search-results__facets search-filters" aria-controls="search-results" />
                        </div>

                        <div class="col-12 col-lg-10 offset-lg-1" role="main">
                            <div class="cludo-search-results__results-wrapper">
                                <div class="cludo-search-results__results search-results" role="region" id="search-results" aria-live="polite" />
                            </div>
                        </div>
                    </div>
                </template>
            </VsEmbedWrapper>
        </div>
    </div>
    <VsContainer v-else>
        <div class="vs-search">
            <div class="vs-search__container">
                <div 
                    class="vs-search__widget"
                    v-if="searchInputModule[0]"
                >
                    <VsBrSearchWidget
                        :module="searchInputModule[0]"
                    />

                    <VsBrDivider />
                </div>
                <template
                    v-for="(module, index) in modules"
                    :key="module.id"
                >
                    <VsBrModuleBuilder
                        v-if="moduleNames[index] === searchStore.categoryKey"
                        :modules="[module]"
                    />
                </template>

                <div class="vs-search__results">
                    <div>
                        <VsHeading
                            class="my-0"
                            heading-style="heading-m"
                            :level="2"
                        >
                            {{ configStore.getLabel('search', 'search.results') }}
                        </VsHeading>
                        <VsDetail v-if="!searchStore.isLoading">
                            {{ configStore.getLabel('search', 'results.first-sentence') }}
                            {{ searchStore.totalResults }}
                            {{ configStore.getLabel('search', 'results.second-sentence') }}
                        </VsDetail>
                    </div>
                    <VsBrSearchSort
                        v-if="!searchStore.isLoading
                            && searchStore.categoryKey === 'events'"
                    />
                </div>

                <div
                    class="vs-search__selected_filters"
                    v-if="!searchStore.isLoading
                        && searchStore.selectedLocations.length > 0"
                >
                    <div class="vs-search__filter-header">
                        <VsDetail>
                            <b>{{ configStore.getLabel('search', 'selected-filters-label') }}:</b>
                        </VsDetail>
                        <VsLink
                            href="#"
                            @click.prevent="clearSelectedLocations"
                        >
                            {{ configStore.getLabel('search', 'remove-filters') }}
                        </VsLink>
                    </div>
                    <VsTag
                        v-for="location in searchStore.selectedLocations"
                        :key="location.Key"
                        class="vs-search__filter-tag"
                        @click="searchStore.removeSelectedLocationByLocation(location)"
                        :aria-label="`${configStore.getLabel('search', 'events.location-filter-tag-aria-label')} ${location.Label}`"
                    >
                        <template #default>
                            <b>{{ configStore.getLabel('search', 'events.location-filter-tag') }}: </b>
                            <span class="me-050">{{ location.Label }}</span>
                            <VsIcon
                                icon="fa-regular fa-xmark"
                                size="xxs"
                            />
                        </template>
                    </VsTag>
                </div>

                <VsBrDivider class="mb-200" />

                <VsLoadingSpinner v-if="searchStore.isLoading" />

                <VsBrSearchResults v-else />
            </div>

            <VsWarning class="vs-search__error--no-js mb-300">
                {{ configStore.getLabel('search', 'no-js') }}
            </VsWarning>
        </div>
    </VsContainer>
</template>

<script setup lang="ts">
import useVerifyCookies from '~/composables/useVerifyCookies.ts';
import cookieValues from '~/utls/required-cookies-data.ts';

import type { Page } from '@bloomreach/spa-sdk';

import {
    inject,
    onMounted,
    onBeforeMount,
    provide,
} from 'vue';
import {
    VsContainer,
    VsDetail,
    VsEmbedWrapper,
    VsHeading,
    VsIcon,
    VsLink,
    VsLoadingSpinner,
    VsTag,
    VsWarning,
} from '@visitscotland/component-library/components';

import useConfigStore from '~/stores/configStore.ts';
import useSearchStore from '~/stores/searchStore.ts';

import dataLayerComposable from '~/composables/dataLayer.ts';

import VsBrDivider from './VsBrDivider.vue';
import VsBrModuleBuilder from './VsBrModuleBuilder.vue';
import VsBrSearchWidget from './VsBrSearchWidget.vue';
import VsBrSearchResults from './VsBrSearchResults.vue';
import VsBrSearchSort from './VsBrSearchSort.vue';
import type { SearchFilterCategory } from '~/types/types';

const { cookiesLoaded, cookiesAllowed } = useVerifyCookies(cookieValues.embed);


const page: Page | undefined = inject('page');
const configStore = useConfigStore();
const searchStore = useSearchStore();
const dataLayerHelper = dataLayerComposable();
let pageItems;
const searchInputModule: any = [];

const route = useRoute();

type Props = {
    modules: any[];
};

const { modules } = defineProps<Props>();

const moduleNames = [];

const locations: SearchFilterCategory[] = [];
provide('location-filters', locations);

onBeforeMount(() => {
    if (configStore.searchFilters.postcodeareas){
        for (const location of Object.entries(configStore.searchFilters.postcodeareas)) {
            locations.push({
                Key: location[1].id,
                Parameter: location[1].parameter,
                Label: location[1].label,
            });
        }
    } else return;
    
});

for (let x = 0; x < modules.length; x++) {
    const hippoBean = page?.getContent(modules[x].hippoBean.$ref);

    moduleNames.push(hippoBean?.model.data.name);
}

if (page) {
    pageItems = configStore.pageItems;

    pageItems.some((item) => {
        if (item.type === 'SearchWidgetModule') searchInputModule.push(item);
    });
}

function pageCloseAnalytics() {
    // This event should only be fired if the user is leaving search without clicking a result.
    if (searchStore.eventHasBeenClicked) return;

    dataLayerHelper.createDataLayerObject('siteSearchCloseEvent', {
        search_query: searchStore.searchTerm,
        search_usage_index: searchStore.searchInSessionCount,
        query_input: searchStore.queryInput,
        page_number: searchStore.currentPage,
        results_count: searchStore.totalResults,
    });
}

onMounted(() => {
    // Set API query parameters using the URL parameters.
    searchStore.searchTerm = route.query['search-term'] as string;
    searchStore.categoryKey = route.query.category as string;

    if (route.query.subcategories) {
        const routeSubcategories = route.query.subcategories as string;

        searchStore.subcategoryKeys = routeSubcategories.split(',');

        searchStore.subcategoryKeys.forEach((subcategoryKey) => {
            const match = searchStore.orderedSubcategories.find(
                (subcategory) => subcategoryKey === subcategory.Key,
            );

            if (match) searchStore.subcategorySelected.push(match);
        });
    }

    if (route.query.postcodeareas) {
        const routePostcodeareas = route.query.postcodeareas as string;
        searchStore.postcodeareas = routePostcodeareas;
    }

    if(route.query.locations) {
        const routeLocations = route.query.locations as string;

        const routeLocationKeys = routeLocations.split(',');

        locations.forEach((location) => {
            if (routeLocationKeys.includes(location.Key)) {
                searchStore.selectedLocations.push(location);
            }
        });
    }

    searchStore.currentPage = Number(route.query.page) || 1;
    searchStore.fromDate = route.query['from-date'] as string;
    searchStore.toDate = route.query['to-date'] as string;
    searchStore.sortBy = route.query['sort-by'] as string;
    searchStore.location = route.query.location as string;
    searchStore.postcode = route.query.postcode as string;
    searchStore.postcodeareas = route.query.postcodeareas as string;
    searchStore.radius = Number(route.query.radius) || 0;
    searchStore.when = route.query.when as string;

    searchStore.getSearchResults();

    window.onbeforeunload = () => {
        pageCloseAnalytics();
    };

    dataLayerHelper.createDataLayerObject('siteSearchOpenEvent', {
        referrer_page: document.referrer,
    });

    // Subscribe once per update to the store before running siteSearchUsageEvent
    // to receive the results count once they've loaded
    searchStore.$subscribe(() => {
        if (route.query['search-term']) {
            dataLayerHelper.createDataLayerObject('siteSearchUsageEvent', {
                search_query: searchStore.searchTerm,
                search_category: searchStore.categoryKey ? searchStore.categoryKey : null,
                query_input: searchStore.queryInput,
                results_count: searchStore.totalResults,
                search_usage_index: searchStore.searchInSessionCount,
                search_type: 'initial',
                search_origin: route.query['category'] === 'events' ? 'events_page' : 'home_page',
            });
        } else if (route.query['category']) {
            dataLayerHelper.createDataLayerObject('siteSearchUsageEvent', {
                search_category: searchStore.categoryKey,
                results_count: searchStore.totalResults,
                search_usage_index: searchStore.searchInSessionCount,
                search_type: 'initial',
                search_origin: route.query['subcategories'] ? 'events_page' : 'home_page',
                interaction_type: 'category_click',
            });
        }
    }, {
        once: true,
    });
});

function clearSelectedLocations() {
    searchStore.selectedLocations = [];
    searchStore.currentPage = 1;
    searchStore.setUrlParameters();
}
</script>

<style lang="scss">
.vs-search {
    &__results {
        display: flex;
        justify-content: space-between;
        margin: 2rem 0;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 2rem;
        }
    }

    &__error--no-js {
        display: none;
    }

    &__filter-tag {
        cursor: pointer;
    }

    &__filter-header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
    }
}

.no-js {
    .vs-search {
        &__container {
            display: none;
        }

        &__error--no-js {
            display: block;
        }
    }
}
</style>
