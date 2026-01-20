__d("polarisCreateSelectorWithArg", ["reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("reselect").defaultMemoize(function() {
            var t = e.apply(void 0, arguments),
                n = new Map;
            return function(e) {
                var r = e;
                if (Array.isArray(e) && (r = e.join("$_$")), n.has(r)) return n.get(r);
                var o = t(e);
                return n.set(r, o), o
            }
        })
    }
    var s = function() {
            var t = o("reselect").createSelectorCreator(e).apply(void 0, arguments);
            return function(e, n) {
                return t(e)(n)
            }
        },
        u = s;
    l.default = u
}), 98)