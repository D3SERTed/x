__d("useCometRouterMainTabKey", ["FBLogger", "useCometRouterState"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t, n = r("useCometRouterState")();
        if (n == null) throw r("FBLogger")("comet_infra").mustfixThrow("Attempting to get main tab key without a router state (provided by the CometRouterStateProvider/CometRouterStateContext).");
        return (e = (t = n.main) == null || (t = t.route) == null ? void 0 : t.tabKey) != null ? e : "__main_tab"
    }
    l.default = e
}), 98)