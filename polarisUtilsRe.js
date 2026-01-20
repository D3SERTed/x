__d("polarisUtilsRe", ["Polarisbs_array", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("Polarisbs_array"));

    function s(e, t) {
        return e ? e[0] : t
    }

    function u(t) {
        return e.fold_left(function(e, t) {
            return t && e.push(t[0]), e
        }, [], t)
    }
    l.$pipe$unknown = s, l.arrayCompact = u
}), 34)