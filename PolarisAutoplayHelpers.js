__d("PolarisAutoplayHelpers", ["PolarisDOMRectUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return .25
    }

    function s(e, t) {
        var n = window.innerHeight / 2,
            r = e + t / 2;
        return Math.abs(n - r)
    }

    function u(t, n) {
        if (t.size === 0) return null;
        var r = e(),
            o = t.filter(function(e, t) {
                return !(n.includes(t) || e.percentVisible < r || e.boundingRect == null)
            }).min(function(e, t) {
                var n = e.boundingRect,
                    r = n.height,
                    o = n.y,
                    a = t.boundingRect,
                    i = a.height,
                    l = a.y;
                return s(o, r) - s(l, i)
            });
        return o == null ? null : t.findKey(function(e) {
            var t, n;
            return ((t = e.boundingRect) == null ? void 0 : t.y) === ((n = o.boundingRect) == null ? void 0 : n.y)
        })
    }

    function c(e) {
        return {
            boundingRect: o("PolarisDOMRectUtils").getRect(e.element),
            percentVisible: e.percentVisible
        }
    }
    l.selectCurrentlyPlayingVideo = u, l.getVisibilitySnapshotFromViewpointSnapshot = c
}), 98)