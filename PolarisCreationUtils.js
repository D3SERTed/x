__d("PolarisCreationUtils", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        var n = e / t,
            r = n < 1 ? 1 : n,
            o = e >= t ? [(e - t) / 2, 0] : [0, (t - e) / 2];
        return {
            offsetLeft: o[0],
            offsetTop: o[1],
            scaleFactor: r
        }
    }

    function l(e) {
        return e.pathname.indexOf("/create/") !== -1
    }
    i.getDefaultCrop = e, i.hasCreationUrl = l
}), 66)