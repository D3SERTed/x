__d("syncPolarisRelayUserHighlights", ["FBLogger", "PolarisReelModel", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var o, a = e == null || (o = e.highlights) == null ? void 0 : o.edges;
        if (!(a == null || n == null)) {
            var i = a.map(function(e) {
                return e.node
            });
            if (i.length) try {
                var l = i.map(function(e) {
                    return r("PolarisReelModel").fromGraphResponse(e).toReduxStore()
                });
                t({
                    highlightReels: l,
                    type: "PROFILE_PAGE_SYNC_RELAY_HIGHLIGHTS",
                    userId: n
                })
            } catch (e) {
                var s = r("getErrorSafe")(e);
                r("FBLogger")("ig_web").catching(s).warn("Failed to sync highlights to redux")
            }
        }
    }
    l.default = e
}), 98)