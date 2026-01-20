__d("cometRouterBuildInitialRouterState", ["CometHeroLogging", "CometProductAttribution", "MaintainedRouteConfig", "cometRouterConstants", "getTimeSpentDataFromConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.tabKey
    }

    function s(t, n, a, i, l, s, u, c, d, m) {
        var p;
        m === void 0 && (m = !1);
        var _ = c != null ? c : "initial",
            f = null,
            g = null,
            h = a != null ? a : r("getTimeSpentDataFromConfig")(t, null, null, _),
            y = i != null ? l != null ? l : r("getTimeSpentDataFromConfig")(i, null, null, _) : null;
        if (s != null) {
            var C, b;
            f = s.makeCometRouteContainer(s.getEnvironmentProviderForRoute(t), t.rootView, {
                routeParams: t.params,
                routeProps: t.rootView.props,
                timeSpentMetaData: h
            }), i != null && (g = s.makeCometRouteContainer(s.getEnvironmentProviderForRoute(i), i.rootView, {
                routeParams: i.params,
                routeProps: i.rootView.props,
                timeSpentMetaData: y
            })), (C = f) == null || C.loadIfNeeded(), (b = g) == null || b.loadIfNeeded()
        }
        var v = m ? void 0 : r("CometHeroLogging").genHeroInteractionUUIDAndMarkStart(n),
            S = ((p = o("MaintainedRouteConfig").getMaintainedRouteConfig(e(t))) == null ? void 0 : p.maintained) === !0,
            R = {
                main: {
                    entryPointContainer: f,
                    mainScrollKey: S ? Date.now() : null,
                    mutableState: {},
                    navigationInteractionID: v,
                    productAttribution: o("CometProductAttribution").getProductAttributionFromRoute(t, "via_cold_start"),
                    referrer: {
                        isBackgroundRoute: i != null,
                        navigationType: _ != null ? _ : "initial",
                        url: u
                    },
                    route: t,
                    timeSpentMetaData: h
                },
                routeKey: d != null ? d : r("cometRouterConstants").INIT_ROUTE_KEY
            };
        return i != null && (R = babelHelpers.extends({}, R, {
            pushViewStack: [{
                depth: 1,
                entryPointContainer: g,
                key: "pushView-key-" + Date.now(),
                mutableState: {},
                navigationInteractionID: v,
                productAttribution: o("CometProductAttribution").getProductAttributionFromRoute(i, "via_cold_start"),
                referrer: {
                    navigationType: _ != null ? _ : "initial"
                },
                route: i,
                timeSpentMetaData: y
            }]
        })), R
    }
    l.default = s
}), 98)