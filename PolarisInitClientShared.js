__d("PolarisInitClientShared", ["CometRouteURL", "FalcoLoggerTransports", "IGNavChain", "PolarisInteractionTracingExtensions", "PolarisTimeSpent", "StylesManifest", "TrustedTypes", "TrustedTypesIGWWWAliteSiteDefaultPolicyOptions", "asyncParams", "cometAsyncRequestHeaders", "initIGWebJSErrorLogging", "polarisNavChainTracePolicyMapper"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "hl",
        s = "locale",
        u = "__d",
        c = "www",
        d = "X-IG-D";

    function m() {
        var t = o("CometRouteURL").getWindowURLParams(),
            n = t == null ? void 0 : t[e],
            r = t == null ? void 0 : t[s];
        n != null && o("asyncParams").add(e, String(n)), r != null && o("asyncParams").add(s, String(r)), o("asyncParams").add(u, c), o("cometAsyncRequestHeaders").registerHeaderProvider(function() {
            var e;
            return e = {}, e[d] = c, e
        })
    }

    function p(e) {
        r("TrustedTypes").createDefaultPolicy(r("TrustedTypesIGWWWAliteSiteDefaultPolicyOptions")), r("StylesManifest")(), r("PolarisInteractionTracingExtensions").install(e), r("IGNavChain").init({
            tracePolicyMapper: r("polarisNavChainTracePolicyMapper")
        }), r("PolarisTimeSpent").init(), m(), r("initIGWebJSErrorLogging")(), o("FalcoLoggerTransports").attach()
    }
    l.initClientShared = p
}), 98)