__d("PolarisSearchConstants", ["fbt", "keyMirror"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "HASHTAG_RESULT",
        u = "LOCATION_RESULT",
        c = "PLACE_RESULT",
        d = "USER_RESULT",
        m = "KEYWORD_RESULT",
        p = "INFORM_MODULE_RESULT",
        _ = {
            BLENDED: "blended",
            HASHTAG: "hashtag",
            LOCATION: "location",
            USER: "user"
        },
        f = {
            HASHTAG: "hashtag",
            KEYWORD: "keyword",
            LOCATION: "place",
            USER: "user"
        },
        g = r("keyMirror")({
            default: null,
            notPersonalized: null
        }),
        h = r("keyMirror")({
            SELECTED_WITH_KEYBOARD: null,
            SELECTED_WITH_MOUSE: null
        }),
        y = s._( /*BTDS*/ "Search"),
        C = Object.freeze({
            chaining: "chaining",
            close_friends: "close_friends",
            suggested: "suggested"
        }),
        b = Object.freeze(babelHelpers.extends({}, C, {
            recent: "recent"
        })),
        v = Object.freeze(babelHelpers.extends({}, b, {
            server_results: "server_results",
            story_ring: "story_ring"
        }));
    l.HASHTAG_RESULT = e, l.LOCATION_RESULT = u, l.PLACE_RESULT = c, l.USER_RESULT = d, l.KEYWORD_RESULT = m, l.INFORM_MODULE_RESULT = p, l.SEARCH_CONTEXT = _, l.RECENT_SEARCH_TYPES = f, l.SearchTabConstants = g, l.SEARCH_SELECTED_METHOD = h, l.IMPERSONATION_SEARCH_TEXT = y, l.SEARCH_NULLSTATE_DYNAMIC_SECTION_TYPE = C, l.SEARCH_NULLSTATE_SECTION_TYPE = b, l.SEARCH_CLICK_TYPE = v
}), 226)