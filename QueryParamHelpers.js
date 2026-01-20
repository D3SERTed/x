__d("QueryParamHelpers", ["InstagramQueryParamsHelper"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["__static_root", "api", "hl", "locale", "next", "__d", "gk_enable", "gk_disable", "ref", "mh_p_min"];

    function s(t) {
        var n = o("InstagramQueryParamsHelper").getQueryParams(window.location.search || "");
        return Object.keys(n).forEach(function(t) {
            e.indexOf(t) === -1 && delete n[t]
        }), t == null ? void 0 : t.addQueryParams(new Map(Object.entries(n)))
    }
    l.PERSIST_PARAMS = e, l.addInPersistentQueryParams = s
}), 98)