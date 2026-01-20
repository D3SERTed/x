__d("CDSThemeConfig", ["CDSStyleXDarkTheme", "CDSStyleXDefaultTheme", "DspCDSWebLegacyThemeUsage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends({}, r("CDSStyleXDefaultTheme")),
        s = babelHelpers.extends({}, r("CDSStyleXDarkTheme"));
    Object.assign(e, r("DspCDSWebLegacyThemeUsage").light), Object.assign(s, r("DspCDSWebLegacyThemeUsage").dark);
    var u = {
        dark: s,
        light: e,
        type: "VARIABLES"
    };
    l.default = u
}), 98)