__d("PolarisGetCreationModalDimensions", ["IGDSThemeConstantsHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e = o("IGDSThemeConstantsHelpers")).getNumericValue("creation-header-height"),
        u = e.getNumericValue("creation-padding-x"),
        c = e.getNumericValue("creation-min-padding-x"),
        d = e.getNumericValue("creation-padding-y"),
        m = e.getNumericValue("creation-settings-width"),
        p = e.getNumericValue("creation-modal-max-height"),
        _ = e.getNumericValue("creation-modal-min-height");

    function f() {
        var e = window.innerWidth || 0,
            t = window.innerHeight || 0,
            n = Math.min(e, t),
            r = n - d - u,
            o = r - s,
            a = Math.min(e - c - m, p - s),
            i = Math.min(a + s, p),
            l = _,
            f = l - s,
            g = o + m,
            h = Math.min(e - c, p - s + m),
            y = f + m;
        return {
            modalDimensions: {
                height: r,
                maxHeight: i,
                maxWidth: a,
                minHeight: l,
                minWidth: f,
                width: o
            },
            modalDimensionsWithSetting: {
                maxWidth: h,
                minWidth: y,
                width: g
            }
        }
    }
    l.default = f
}), 98)