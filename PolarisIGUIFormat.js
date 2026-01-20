__d("PolarisIGUIFormat", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t = l(e);
        return Math.floor((t - 1) / 3) * 3
    }

    function l(e) {
        return e < 1 ? 0 : Math.floor(Math.log(Math.abs(e)) / Math.LN10) + 1
    }

    function s(t, n) {
        var r = e(t),
            o = l(t),
            a = Math.pow(10, r - ((o - r) % 3 ? n : n - 1)),
            i = Math[t < 0 ? "ceil" : "floor"];
        return i(t / a) * a
    }

    function u(e) {
        return s(e, 1)
    }
    i.truncateNumberPrecisionConsumer = u
}), 66)