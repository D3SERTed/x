__d("PolarisDOMRectUtils", ["PolarisDOMRect"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.getBoundingClientRect()
    }

    function s(e, t) {
        return e.right >= t.left && e.left <= t.right && e.top <= t.bottom && e.bottom >= t.top
    }

    function u(e, t) {
        if (e == null || t == null || !s(e, t)) return null;
        var n = Math.max(t.left, e.left),
            o = Math.max(t.top, e.top),
            a = Math.min(t.right, e.right),
            i = Math.min(t.bottom, e.bottom);
        return new(r("PolarisDOMRect"))(n, o, a - n, i - o)
    }

    function c(e, t) {
        return e == null || t == null ? 0 : (t.width === 0 || t.height === 0) && e != null ? 1 : e.width === 0 || e.height === 0 ? 0 : e.width * e.height / (t.width * t.height)
    }

    function d(e, t) {
        if (e == null || t == null) return null;
        if (!s(e, t)) return e;
        var n = t.top - e.top,
            o = e.bottom - t.bottom;
        return n > o ? new(r("PolarisDOMRect"))(e.left, e.top, e.width, n) : new(r("PolarisDOMRect"))(e.left, t.bottom, e.width, o)
    }

    function m(e, t) {
        if (e == null || t == null) return !1;
        var n = 1;
        return Math.abs(e.top - t.top) < n && Math.abs(e.bottom - t.bottom) < n && Math.abs(e.left - t.left) < n && Math.abs(e.right - t.right) < n
    }
    l.getRect = e, l.computeRectIntersection = u, l.computeRectVisibility = c, l.computeRectVerticalSubtraction = d, l.areRectsEqualish = m
}), 98)