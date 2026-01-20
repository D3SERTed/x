__d("subscribeToPolarisRelayConnectedClipsHome", ["PolarisClipsHomeNonProfiledFragment", "PolarisClipsHomeNonProfiledQuery", "PolarisPostActionPostLoadedV2", "buildSubscriptionForQuery", "getPolarisPostIdFromNativeId"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        if ((e == null ? void 0 : e.xdt_api__v1__clips__connected__connection_v2) != null) {
            var a = n().posts,
                i = e.xdt_api__v1__clips__connected__connection_v2.edges.map(function(e) {
                    return e.node.media
                });
            i.forEach(function(e) {
                var n = r("getPolarisPostIdFromNativeId")(e == null ? void 0 : e.id);
                a.byId.get(n) == null && t(o("PolarisPostActionPostLoadedV2").postLoadedV2([e], e.code))
            })
        }
    }

    function s(t, n, a) {
        return o("buildSubscriptionForQuery").buildSubscriptionForFragment(t, n, a, r("PolarisClipsHomeNonProfiledQuery"), r("PolarisClipsHomeNonProfiledFragment"), e)
    }
    l.default = s
}), 98)