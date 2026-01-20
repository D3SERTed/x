__d("getRGBString_NOT_SSR_SAFE_DO_NOT_USE", ["XIGStyleXDarkTheme", "XIGStyleXDefaultTheme"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        t === void 0 && (t = "light");
        var n = t === "light" ? r("XIGStyleXDefaultTheme")[e] : r("XIGStyleXDarkTheme")[e];
        return "rgb(" + n + ")"
    }
    l.default = e
}), 98)