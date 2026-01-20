__d("PolarisLogPageView", ["PolarisGetRoutePageLogging", "PolarisLogger", "PolarisTimeSpent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("PolarisGetRoutePageLogging").getRoutePageLogging(e);
        t && (o("PolarisLogger").logPageView(t.name, t.params), r("PolarisTimeSpent").logPage(t.name, t.params))
    }
    l.default = e
}), 98)