__d("PolarisDynamicExploreTypes", ["keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            CHANNEL: "channel",
            CLIPS: "clips",
            IGTV: "igtv",
            MEDIA: "media",
            SHOPPING: "shopping"
        },
        s = [e.MEDIA, e.CHANNEL, e.CLIPS],
        u = {
            DYNAMIC_GRID: "dynamic_grid",
            MEDIA_GRID: "media_grid",
            ONE_BY_TWO_LEFT: "one_by_two_left",
            ONE_BY_TWO_RIGHT: "one_by_two_right",
            TWO_BY_TWO_LEFT: "two_by_two_left",
            TWO_BY_TWO_RIGHT: "two_by_two_right"
        },
        c = {
            CHANNEL: "channel",
            CLIPS: "clips",
            IGTV: "igtv",
            MEDIA: "media",
            SHOPPING: "shopping"
        },
        d = [c.MEDIA, c.CHANNEL, c.CLIPS],
        m = {
            DISCOVER_VIDEOS: "discover_videos",
            EDITORIAL: "feed_channel",
            IGTV_PREVIEW: "igtv_preview",
            TOP_LIKED_VIDEOS: "top_liked_videos",
            TOPIC: "topics_igtv",
            TRENDING_EVENTS: "events_igtv",
            VIDEO_CREATOR: "video_creator",
            WATCH_AGAIN: "watch_again"
        },
        p = {
            ACCOUNT_REC: 14,
            ACCOUNT_RECS_AS_NETEGO: 7,
            ACCOUNT_RECTS: 8,
            BLOKS: 25,
            CHANNEL: 1,
            CHECKOUT: 18,
            CLIPS: 24,
            CREATORS: 20,
            DESTINATION_PIVOT: 19,
            GUIDES: 26,
            GUIDES_CHANNEL: 27,
            IGTV_CHANNEL: 22,
            IGTV_MEDIA: 16,
            IGTV_TRAY: 13,
            INTEREST_KEYWORD_RECOMMENDATION: 28,
            INTEREST_KEYWORD_RECOMMENDATION_LIST: 29,
            INTEREST_SELECTION: 2,
            LIVE_REPLAY: 12,
            MEDIA: 0,
            MEDIA_LOCATION_MAP: 23,
            REELS: 3,
            REELS_TOP_LIVE: 5,
            RELATED_ITEMS: 9,
            SEARCH_RESULT: 30,
            SHOPPING: 17,
            SHOPPING_CAROUSEL: 21,
            SPOTLIGHT: 10,
            SUGGESTED_HASHTAG: 11,
            SUGGESTED_TOPIC: 15,
            TITLE: 4,
            VIDEO_CAROUSEL: 6
        },
        _ = r("keyMirror")({
            home_explore_grid: null,
            keyword_grid: null,
            serp_top_results_grid: null
        }),
        f = {
            accounts: "accounts",
            audio: "audio",
            places: "places",
            tags: "tags"
        },
        g = babelHelpers.extends({
            top: "top"
        }, f);
    l.ITEM_TYPE = e, l.SUPPORTED_ITEM_TYPES = s, l.LAYOUT_TYPE = u, l.SUPPORTED_FEED_TYPES = d, l.DISCOVERY_ITEM_TYPE = p, l.DYNAMIC_EXPLORE_GRID_TYPES = _, l.DYNAMIC_EXPLORE_ENTITY_SERP_TABS = f, l.DYNAMIC_EXPLORE_SERP_TABS = g
}), 98)