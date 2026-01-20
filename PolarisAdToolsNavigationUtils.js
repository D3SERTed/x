__d("PolarisAdToolsNavigationUtils", ["PolarisNavigationUtils", "XPolarisAdToolsControllerRouteBuilder", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var a = r("XPolarisAdToolsControllerRouteBuilder").buildURL({
            context: t,
            flow_id: e
        });
        o("PolarisNavigationUtils").openURLWithFullPageReload(a), n()
    }

    function s(e, t) {
        var n = r("XPolarisAdToolsControllerRouteBuilder").buildURL({
            context: e,
            flow_id: t != null ? t : r("uuidv4")()
        });
        o("PolarisNavigationUtils").openExternalURL(n, "_blank")
    }
    l.handleAdToolsPageFullReload = e, l.navigateToAdTools = s
}), 98)