__d("PolarisTimeSpent", ["PolarisTimeSpentBitArrayLogger", "PolarisTimeSpentNavigation", "PolarisTimeSpentNavigationLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        o("PolarisTimeSpentNavigationLogger").initTimeSpentNavigationLogger(), o("PolarisTimeSpentBitArrayLogger").initTimeSpentBitArrayLogger()
    }

    function s(e, t) {
        u() && o("PolarisTimeSpentNavigation").setPage(e, t)
    }

    function u() {
        var e = o("PolarisTimeSpentNavigation").getPageInfo();
        return e == null
    }

    function c() {
        return !u()
    }
    var d = {
        init: e,
        logPage: s,
        shouldLogInPageMetadata: c
    };
    l.default = d
}), 98)