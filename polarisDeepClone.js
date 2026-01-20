__d("polarisDeepClone", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(t) {
        var n = t;
        return Array.isArray(t) ? n = t.map(e) : t === Object(t) && (n = {}, Object.keys(t).forEach(function(r) {
            n[r] = e(t[r])
        })), n
    }
    i.default = e
}), 66)