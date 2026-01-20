__d("LSPlatformGraphQLLightspeedRequestForIGD", ["CometRelay", "LSPlatformGraphQLLightspeedRequestForIGDQuery.graphql", "XPlatRelayEnvironment"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, r, a, i, l) {
        return o("CometRelay").fetchQuery(o("XPlatRelayEnvironment").getRelayEnvironment(), e !== void 0 ? e : e = n("LSPlatformGraphQLLightspeedRequestForIGDQuery.graphql"), {
            deviceId: t,
            requestId: r,
            requestPayload: a,
            requestType: i
        }).toPromise().then(function(e) {
            return e == null ? void 0 : e.lightspeed_web_request_for_igd
        })
    }
    l.default = s
}), 98)