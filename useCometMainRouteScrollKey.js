__d("useCometMainRouteScrollKey", ["FBLogger", "getCometRouteScrollKey", "useCometRouterState"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = r("useCometRouterState")();
        if (e == null) throw r("FBLogger")("comet_infra").mustfixThrow("Attempting to get main tab key without a router state (provided by the CometRouterStateProvider/CometRouterStateContext).");
        var t = e.main.mainScrollKey;
        return e.hosted != null ? r("getCometRouteScrollKey")(e.hosted) : t != null ? r("getCometRouteScrollKey")(e.main) + "__" + t : r("getCometRouteScrollKey")(e.main)
    }
    l.default = e
}), 98)