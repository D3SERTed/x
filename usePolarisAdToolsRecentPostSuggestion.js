__d("usePolarisAdToolsRecentPostSuggestion", ["CometRelay", "react-compiler-runtime", "usePolarisAdToolsRecentPostSuggestionQuery.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e !== void 0 ? e : e = n("usePolarisAdToolsRecentPostSuggestionQuery.graphql");

    function u(e) {
        var t, n, r = o("react-compiler-runtime").c(7),
            a = o("CometRelay").usePreloadedQuery(s, e.usePolarisAdToolsRecentPostSuggestionQueryRef),
            i = a.xdt_ads_ads_manager_fetch_suggestions,
            l = i == null || (t = i.suggestions) == null || (t = t[0]) == null ? void 0 : t.thumbnail_url,
            u = i == null || (n = i.suggestions) == null || (n = n[1]) == null ? void 0 : n.thumbnail_url;
        if (l == null || u == null) return null;
        var c;
        r[0] !== l ? (c = {
            imageUrl: l
        }, r[0] = l, r[1] = c) : c = r[1];
        var d;
        r[2] !== u ? (d = {
            imageUrl: u
        }, r[2] = u, r[3] = d) : d = r[3];
        var m;
        return r[4] !== c || r[5] !== d ? (m = {
            postA: c,
            postB: d
        }, r[4] = c, r[5] = d, r[6] = m) : m = r[6], m
    }
    l.PolarisAdToolsRecentPostSuggestionQuery = s, l.usePolarisAdToolsRecentPostSuggestion = u
}), 98)