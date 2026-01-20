__d("polarisHashCode", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        return "imul" in Math && typeof Math.imul == "function" ? Math.imul(e, t) : e * t | 0
    }

    function l(t) {
        for (var n = 0, r = 0; r < t.length; r++) n = e(31, n) + t.charCodeAt(r) | 0;
        return n
    }
    i.default = l
}), 66)