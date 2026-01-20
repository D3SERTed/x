__d("polarisDebounceCore", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t, n, r, o) {
        r = r || window.setTimeout, o = o || window.clearTimeout;
        var a;

        function i() {
            for (var o = arguments.length, l = new Array(o), s = 0; s < o; s++) l[s] = arguments[s];
            i.reset();
            var u = function() {
                e.apply(n, l)
            };
            u.__SMmeta = e.__SMmeta, a = r(u, t)
        }
        return i.reset = function() {
            o(a)
        }, i
    }
    a.exports = e
}), null)