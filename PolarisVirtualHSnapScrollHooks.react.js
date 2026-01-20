__d("PolarisVirtualHSnapScrollHooks.react", ["FBLogger", "justknobx", "range", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useMemo,
        d = s.useState;

    function m(e) {
        var t = o("react-compiler-runtime").c(27),
            n = e.gutterWidth,
            a = e.initialIndex,
            i = e.initialVisibleItemsGuess,
            l = e.itemCount,
            s = e.itemWidth,
            u = e.onVisibilityChange,
            c = e.overscan,
            m = a === void 0 ? 0 : a,
            _ = m + (i != null ? i : 0),
            f = m > 0 ? m - 1 : 0,
            g;
        t[0] !== _ || t[1] !== f ? (g = {
            end: _,
            start: f
        }, t[0] = _, t[1] = f, t[2] = g) : g = t[2];
        var h = d(g),
            y = h[0],
            C = h[1],
            b;
        t[3] !== y.end || t[4] !== y.start || t[5] !== u || t[6] !== c ? (b = function(t) {
            var e = t.endPct,
                n = t.startPct,
                o = Math.max(Math.floor(n - c), 0),
                a = Math.ceil(e + c);
            isNaN(o) || isNaN(a) ? (r("justknobx")._("89") && r("FBLogger")("ig_web").mustfix("Invalid scroll positions (Start: " + o + ", End: " + a + ")"), C({
                end: 0,
                start: 0
            })) : (o !== y.start || a !== y.end) && C({
                end: a,
                start: o
            }), u != null && u(t)
        }, t[3] = y.end, t[4] = y.start, t[5] = u, t[6] = c, t[7] = b) : b = t[7];
        var v = b,
            S;
        if (t[8] !== y.end || t[9] !== y.start || t[10] !== n || t[11] !== s) {
            var R;
            t[13] !== n || t[14] !== s ? (R = function(t) {
                var e = Array.isArray(s) ? s.reduce(function(e, n, r) {
                    return r < t ? e + n : e
                }, 0) : s * t;
                return {
                    index: t,
                    x: n + e
                }
            }, t[13] = n, t[14] = s, t[15] = R) : R = t[15], S = r("range")(y.start, y.end).map(R), t[8] = y.end, t[9] = y.start, t[10] = n, t[11] = s, t[12] = S
        } else S = t[12];
        var L = S,
            E;
        t[16] !== l || t[17] !== s ? (E = Array.isArray(s) ? s.reduce(p, 0) : l * s, t[16] = l, t[17] = s, t[18] = E) : E = t[18];
        var k = E,
            I;
        t[19] !== n || t[20] !== k ? (I = {
            end: k,
            start: 0,
            width: n
        }, t[19] = n, t[20] = k, t[21] = I) : I = t[21];
        var T = I,
            D;
        return t[22] !== y || t[23] !== T || t[24] !== v || t[25] !== L ? (D = {
            bounds: y,
            gutter: T,
            handleVisibilityChange: v,
            items: L
        }, t[22] = y, t[23] = T, t[24] = v, t[25] = L, t[26] = D) : D = t[26], D
    }

    function p(e, t) {
        return e + t
    }
    l.useVirtualHSnapScroll = m
}), 98)