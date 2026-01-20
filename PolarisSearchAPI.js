__d("PolarisSearchAPI", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = "/api/v1/fbsearch/register_recent_search_click/";
        return o("PolarisInstapi").apiPost(n, {
            body: {
                entity_id: e,
                entity_type: t
            }
        })
    }

    function s(e, t, n) {
        return o("PolarisInstapi").apiGet("/api/v1/tags/search/", {
            query: {
                page_token: n,
                q: e,
                rank_token: t,
                search_surface: "hashtag_search_page"
            }
        }).then(function(e) {
            return e.data
        })
    }

    function u(e, t, n) {
        return o("PolarisInstapi").apiGet("/api/v1/fbsearch/account_serp/", {
            query: {
                page_token: n,
                query: e,
                rank_token: t,
                search_surface: "user_serp"
            }
        }).then(function(e) {
            return e.data
        })
    }

    function c(e, t, n) {
        return o("PolarisInstapi").apiGet("/api/v1/fbsearch/places/", {
            query: {
                page_token: n,
                query: e,
                rank_token: t,
                search_surface: "places_search_page"
            }
        }).then(function(e) {
            return e.data
        })
    }

    function d(e, t) {
        return o("PolarisInstapi").apiGet("/api/v1/music/audio_global_search/", {
            query: {
                page_token: t,
                query: e,
                search_surface: "audio_serp"
            }
        }).then(function(e) {
            return e.data
        })
    }

    function m(e, t, n, r) {
        var a = babelHelpers.extends({
            query: t,
            search_session_id: r != null ? r : ""
        }, e != null && n != null ? {
            next_max_id: e,
            rank_token: n
        } : Object.freeze({}));
        return o("PolarisInstapi").apiGet("/api/v1/fbsearch/search_engine_result_page/", {
            query: a
        }).then(function(e) {
            return e.data
        })
    }

    function p(e, t, n, r) {
        var a = babelHelpers.extends({
            enable_metadata: !0,
            query: t,
            search_session_id: r != null ? r : ""
        }, e != null && n != null ? {
            next_max_id: e,
            rank_token: n
        } : Object.freeze({}));
        return o("PolarisInstapi").apiGet("/api/v1/fbsearch/web/top_serp/", {
            query: a
        }).then(function(e) {
            return e.data
        })
    }
    l.registerSearchClickInRecentSearches = e, l.getTagsSERPData = s, l.getAccountsSERPData = u, l.getPlacesSERPData = c, l.getAudioSERPData = d, l.getKeywordExploreGrid = m, l.getKeywordExploreGridWithHashtagSerp = p
}), 98)