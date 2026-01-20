__d("useCometIsMainRouteMaintained", ["MaintainedRouteConfig", "useCometRouterMainTabKey"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t = r("useCometRouterMainTabKey")();
        return t != null && ((e = o("MaintainedRouteConfig").getMaintainedRouteConfig(t)) == null ? void 0 : e.maintained) === !0
    }
    l.default = e
}), 98)