__d("polarisConfigureUrlForIgsrvAPI", ["FBLogger", "IGServerUrls", "isRelativeURL"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return r("isRelativeURL")(e) || r("FBLogger")("ig_web", "polarisConfigureUrlForIgsrvAPI").mustfix("Non relative URL passed to API: %s", e), !e.startsWith("/api/") && !e.startsWith("/graphql/query") && !e.startsWith("/challenge/") && r("FBLogger")("ig_web", "polarisConfigureUrlForIgsrvAPI").mustfix("non API path passed in %s - THIS WILL BREAK IN PRODUCTION", e), o("IGServerUrls").API_WWW_INSTAGRAM + e
    }
    l.default = e
}), 98)