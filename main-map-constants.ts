export const FULL_SHADED_PLACES = [
    'ChIJ39UebIqp0EcRqI4tMyWV4fQ', // England
    'ChIJdZmmmcoQXkgR2OO3bu8o5fc', // Northern Ireland
    'ChIJ-ydAXOS6WUgRCPTbzjQSfM8', // Republic of Ireland
    'ChIJ7Q8cbLY0ZEgRouilirxxux4', // Wales
    'ChIJ1YEuRDCFY0gRDeDw8bxbAuo', // Isle of Man
    'ChIJv-VNj0VoEkYRK9BkuJ07sKE', // Norway
    'ChIJ-1-U7rYnS0YRzZLgw9BDh1I', // Denmark
    'ChIJ8fA1bTmyXEYRYm-tjaLruCI', // Sweden
    'ChIJ6_ktdpMVvEgRJBv3ZEgxsD8', // Faroe Islands
    'ChIJa76xwh5ymkcRW-WRjmtd6HU', // Germany
    'ChIJu-SH28MJxkcRnwq9_851obM', // Netherlands
    'ChIJuwtkpGSZAEcR6lXMScpzdQk', // Poland
    'ChIJl5fz7WR9wUcR8g_mObTy60c', // Belgium
    'ChIJMVd4MymgVA0R99lHx5Y__Ws', // France
    'ChIJ_ZqKe2cw6UYREPzyaM3PAAA', // Latvia
    'ChIJE74zDxSU3UYRubpdpdNUCvM', // Lithuania
    'ChIJ4wsuREWc40YRewI60MRYJR4', // Kaliningrad
    'ChIJ_UuggpyUkkYRwyW0T7qf6kA', // Estonia
    'ChIJ3fYyS9_KgUYREKh1PNZGAQA', // Finland
    'ChIJQ2Dro1Ir0kgRmkXB5TQEim8', // Iceland
    'ChIJFXfA47sNok4RGOIUAYOdzzQ', // Greenland
    'ChIJI9HkgQm_ikYR8i7GR23fEbY', // Countryside, Åland
    'ChIJUXXYvLMei0YR7zdFQUIM8bA', // Archipelago, Åland
    'ChIJRyEhyrlFlUcR75LTAvZg22Q', // Luxembourg
];

export const ZOOMED_IN_SHADED_PLACES = [
    'ChIJ39UebIqp0EcRqI4tMyWV4fQ', // England
    'ChIJdZmmmcoQXkgR2OO3bu8o5fc', // Northern Ireland
    'ChIJ-ydAXOS6WUgRCPTbzjQSfM8', // Republic of Ireland
    'ChIJ6_ktdpMVvEgRJBv3ZEgxsD8', // Faroe Islands
];

export const SHADED_AREA_STYLE = {
    strokeColor: '#A3A3CC',
    strokeOpacity: 1,
    strokeWeight: 1,
    fillColor: '#A3A3CC',
    fillOpacity: 0.5,
};

export const SCOTLAND_BOUNDS = {
    north: 61.3,
    south: 54.6,
    west: -8.7,
    east: 2.0,
};

// How far the user can pan. This is wider than `SCOTLAND_BOUNDS` because Google
// keeps the whole viewport inside the restriction. With a tight restriction the
// map can't centre on places near the edge, such as the Outer Hebrides, on wide
// screens. East and west are extended equally to keep the default view centred.
export const MAP_RESTRICTION_BOUNDS = {
    ...SCOTLAND_BOUNDS,
    west: -14.0,
    east: 7.3,
};

// Google place IDs of the island groups that need a larger search radius.
// IDs are used because the destination titles are translated.
export const LARGE_ISLAND_PLACE_IDS = [
    'ChIJZWkCw-twjUgRWd7FND7XoSI', // Outer Hebrides
    'ChIJHxJB75Ofm0gRULBCBhpoDAM', // Orkney
    'ChIJz8MDaGgUnEgRf1XLFSWaY9M', // Shetland
];

export const DEFAULT_ZOOM = 6;
export const MAX_ZOOM = 17;
export const CATEGORY_VISIBLE_ZOOM = 11;
export const VIEWPORT_ZOOM_THRESHOLD = 1;
export const SEARCH_AREA_MIN_ZOOM = 7;
export const NUMBER_OF_RESULTS = 20;
export const DEFAULT_CENTER = {
    lat: 56.490153,
    lng: -4.10959,
};

