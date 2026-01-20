__d("PolarisBigNumberCJKFormatter", ["fbt"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e) {
        if (e <= 0 || isNaN(e)) return String(0);
        var t = Math.floor(Math.log10(e)),
            n = e / Math.pow(Math.pow(10, 4), Math.floor(t / 4));
        return n = n >= Math.pow(10, 3) ? Math.floor(n) : Math.floor(n * 10) / 10, String(n)
    }

    function u(t) {
        var n = e(t);
        return t > 99999999 ? s._( /*BTDS*/ "{value} hundred-million", [s._param("value", n)]) : t > 9999 ? s._( /*BTDS*/ "{value} ten-thousand", [s._param("value", n)]) : n
    }
    l.formatLargeNumberForCJKLocale = u
}), 226)