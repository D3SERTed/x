__d("usePolarisAdToolsPartnerContentAvailable", ["CometRelay", "react-compiler-runtime", "usePolarisAdToolsPartnerContentAvailableQuery.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e !== void 0 ? e : e = n("usePolarisAdToolsPartnerContentAvailableQuery.graphql");

    function u(e) {
        var t, n = o("react-compiler-runtime").c(2),
            r = o("CometRelay").usePreloadedQuery(s, e.usePolarisAdToolsPartnerContentAvailableQueryRef),
            a = r == null || (t = r.user) == null || (t = t.business_manager) == null || (t = t.medias) == null || (t = t.edges) == null || (t = t[0]) == null || (t = t.node) == null || (t = t.image) == null ? void 0 : t.uri;
        if (a == null) return null;
        var i;
        return n[0] !== a ? (i = {
            post: {
                imageUrl: a
            }
        }, n[0] = a, n[1] = i) : i = n[1], i
    }
    l.PolarisAdToolsPartnerContentAvailableQuery = s, l.usePolarisAdToolsPartnerContentAvailable = u
}), 98)