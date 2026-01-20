__d("coerceRouteParams", ["coerceRouteParam"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return Object.keys(t).reduce(function(n, o) {
            var a = t[o];
            if (a != null) {
                var i = r("coerceRouteParam")(e[o], a.coercibleType, a.enumType),
                    l = i.valid,
                    s = i.value,
                    u = s != null ? s : a.default;
                l && (n[o] = u), a.legacyNames.forEach(function(e) {
                    n[e] = u
                })
            }
            return n
        }, {})
    }
    l.default = e
}), 98)