__d("PolarisTrackingNodeProvider.react", ["PolarisTrackingNodesContext", "cr:4877", "react", "react-compiler-runtime", "useEmptyFunction", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useMemo,
        p = (e = n("cr:4877")) != null ? e : r("useEmptyFunction");

    function _(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.children,
            a = e.index,
            i = e.ref,
            l = e.trackingNode,
            s = d(r("PolarisTrackingNodesContext")),
            c;
        t[0] !== a || t[1] !== l ? (c = {
            index: a,
            type: l
        }, t[0] = a, t[1] = l, t[2] = c) : c = t[2];
        var m;
        t[3] !== s || t[4] !== c ? (m = [c].concat(s), t[3] = s, t[4] = c, t[5] = m) : m = t[5];
        var _ = m,
            f = p(_),
            g = r("useMergeRefs")(f, i),
            h;
        t[6] !== n || t[7] !== g ? (h = n(g), t[6] = n, t[7] = g, t[8] = h) : h = t[8];
        var y;
        return t[9] !== _ || t[10] !== h ? (y = u.jsx(r("PolarisTrackingNodesContext").Provider, {
            value: _,
            children: h
        }), t[9] = _, t[10] = h, t[11] = y) : y = t[11], y
    }
    l.default = _
}), 98)