__d("handleRateLimitRedirectError", ["InstagramQueryParamsHelper"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        e.location.search.includes("omni_redirect") || e.replace(o("InstagramQueryParamsHelper").appendQueryParams(e.location.pathname, {
            source: "omni_redirect"
        }))
    }
    l.default = e
}), 98)