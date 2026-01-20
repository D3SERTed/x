__d("PolarisMobileNavLoggedOutUtils", ["useCurrentRoute"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "nb",
        s = {
            NAVIGATION_SECTION_DIRECT: "d",
            NAVIGATION_SECTION_LANDING: "l",
            NAVIGATION_SECTION_OWN_PROFILE: "p"
        };

    function u(e) {
        return s[e]
    }

    function c(e) {
        return Object.keys(s).find(function(t) {
            return s[t] === e
        })
    }

    function d(e) {
        var t, n = r("useCurrentRoute")();
        return e === "reelsTab" || e === "popularSearchReelsTab" || e === "profileCardPage" && (n == null || (t = n.rootView) == null || (t = t.props) == null ? void 0 : t.has_background) === !0
    }
    l.NAV_BAR_QUERY_PARAM = e, l.getQueryParam = u, l.getTypeFromQueryParam = c, l.useIsLoggedOutTopNavTransparent = d
}), 98)