__d("CometThemeInfraUtils", ["gkx", "ifRequired"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return r("gkx")("14925") || r("gkx")("14926") || r("gkx")("14927") || r("gkx")("14887")
    }

    function s() {
        var t = {
            auto: null,
            dark: null,
            light: null
        };
        return e() && r("ifRequired")("Cds3CTheme", function(e) {
            t.auto = e.Cds3CThemeWebAuto, t.dark = e.Cds3CThemeWebDark, t.light = e.Cds3CThemeWebLight
        }), t
    }
    l.enableCometThemeInfraThemeInXMDSComponents = e, l.getCometThemeInfraThemesForApp = s
}), 98)