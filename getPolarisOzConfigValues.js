__d("getPolarisOzConfigValues", ["PolarisMobileOzConfigDefaults", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = {},
            n = {};
        return n = babelHelpers.extends({}, o("PolarisMobileOzConfigDefaults").defaultBools, o("PolarisMobileOzConfigDefaults").defaultNumbers, o("PolarisMobileOzConfigDefaults").defaultStrings), babelHelpers.extends({}, e, t, n)
    }

    function s(e) {
        return babelHelpers.extends({}, e)
    }

    function u() {
        var t = {
            oz_www_use_src_object_for_media_source: !0,
            oz_www_use_systemic_risk_abr: !0
        };
        return o("PolarisUA").isMobile() ? e(t) : s(t)
    }
    l.default = u
}), 98)