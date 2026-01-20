__d("PolarisDOMRect", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = window.DOMRect != null ? window.DOMRect : function(e, t, n, r) {
            return {
                bottom: t + r,
                height: r,
                left: e,
                right: e + n,
                top: t,
                width: n,
                x: e,
                y: t
            }
        },
        l = e;
    i.default = l
}), 66)