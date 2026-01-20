__d("IGDSThemeConstantsHelpers", ["XIGStyleXDefaultTheme"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = r("XIGStyleXDefaultTheme")[e];
        return t.includes(".") ? parseFloat(t) : parseInt(t, 10)
    }
    l.getNumericValue = e
}), 98)