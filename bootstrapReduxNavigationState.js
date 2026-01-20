__d("bootstrapReduxNavigationState", ["PolarisGetRoutePageLogging", "PolarisNavigationActions"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return window.location.pathname
    }

    function s(e) {
        var t, n;
        return (t = (n = o("PolarisGetRoutePageLogging").getRoutePageLogging(e)) == null ? void 0 : n.name) != null ? t : ""
    }

    function u(t, n) {
        var r = t.getCurrentRouterState(),
            a = r.routeKey;
        n.dispatch(o("PolarisNavigationActions").locationLoaded(e(), s(r))), t.listen(function() {
            if (r = t.getCurrentRouterState(), r.routeKey !== a) {
                a = r.routeKey;
                var i = e();
                n.dispatch(o("PolarisNavigationActions").locationLoaded(i, s(r))), n.dispatch(o("PolarisNavigationActions").locationChanged(i))
            }
        })
    }
    l.default = u
}), 98)