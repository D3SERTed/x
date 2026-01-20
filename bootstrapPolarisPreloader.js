__d("bootstrapPolarisPreloader", ["PolarisPreloadConstants", "getTopMostRouteInfo"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = null;
        e.listen(function() {
            var o = e.getCurrentRouterState();
            if (n !== o.routeKey) {
                n = o.routeKey;
                var a = r("getTopMostRouteInfo")(o),
                    i = a.route.rootView.props;
                if ((i == null ? void 0 : i[r("PolarisPreloadConstants").POLARIS_PRELOAD_PROP]) != null) {
                    var l = i[r("PolarisPreloadConstants").POLARIS_PRELOAD_PROP];
                    Object.keys(l).forEach(function(e) {
                        var n = l[e],
                            r = n.preloadEnabledOnNav,
                            o = n.request;
                        r && o.disable_preload_on_nav !== !0 && (o.method === "GET" ? t.loadGetQuery([o.url, o.params]) : t.loadPostQuery([o.url, o.params]))
                    })
                }
            }
        })
    }
    l.default = e
}), 98)