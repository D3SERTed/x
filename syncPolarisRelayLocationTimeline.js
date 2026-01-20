__d("syncPolarisRelayLocationTimeline", ["FBLogger", "getErrorSafe", "handlePolarisLocationPostsAPIResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n, o = e == null || (n = e.xdt_location_get_web_info_tab) == null ? void 0 : n.edges;
        if (o != null) {
            var a = o.map(function(e) {
                return e.node
            }).filter(function(e) {
                return (e == null ? void 0 : e.pk) != null
            });
            if (a.length) try {
                t(r("handlePolarisLocationPostsAPIResponse")(a))
            } catch (e) {
                var i = r("getErrorSafe")(e);
                r("FBLogger")("ig_web").catching(i).warn("Failed to sync location posts to redux.")
            }
        }
    }
    l.default = e
}), 98)