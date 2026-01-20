__d("PolarisPPRUtil", ["performanceNow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 250,
        u = new Map,
        c = new Map;

    function d() {
        u.clear()
    }

    function m() {
        var e = Array.from(u.values());
        return u.clear(), e
    }

    function p(e, t) {
        return t + "_" + e
    }

    function _(t) {
        var n = t.isGridView,
            o = t.mediaId,
            a = t.pageId,
            i = p(o, a);
        if (!u.has(i)) {
            var l = {
                isGridView: n,
                loadTime: c.get(i),
                mediaId: o,
                pageId: a,
                timeEnteredViewport: (e || (e = r("performanceNow")))()
            };
            u.set(i, l)
        }
    }

    function f(e) {
        var t = e.mediaId,
            n = e.pageId,
            r = e.timeTaken,
            o = p(t, n),
            a = u.get(o);
        a ? a.loadTime = r : c.has(o) || c.set(o, r)
    }

    function g(t) {
        var n = t.mediaId,
            o = t.pageId,
            a = p(n, o),
            i = u.get(a);
        return i && i.timeInViewport === void 0 && (i.timeInViewport = (e || (e = r("performanceNow")))() - i.timeEnteredViewport), i
    }
    l.PPR_LOGGING_THRESHOLD = s, l.clearPPRMap = d, l.flushMediaStillInViewport = m, l.getPPRKey = p, l.setMediaEntersViewport = _, l.setMediaRendered = f, l.setMediaLeavesViewport = g
}), 98)