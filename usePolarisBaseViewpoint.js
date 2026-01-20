__d("usePolarisBaseViewpoint", ["HiddenSubtreePassiveContext", "PolarisViewpointReact.react", "justknobx", "react", "react-compiler-runtime", "usePolarisViewpointSanityCheck"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect,
        d = s.useRef;

    function m(e, t) {
        var n = o("react-compiler-runtime").c(22),
            a = e.action,
            i = e.id,
            l = d(null),
            s = u(o("PolarisViewpointReact.react").ViewpointOcclusionContext),
            m = u(r("HiddenSubtreePassiveContext"));
        r("usePolarisViewpointSanityCheck")(e);
        var p;
        n[0] !== a || n[1] !== m || n[2] !== t ? (p = function() {
            if (t != null)
                if (r("justknobx")._("1540")) {
                    var e = l.current;
                    if (e == null) return;
                    var n = m.getCurrentState(),
                        o = function(r) {
                            r ? t.untrack(e) : t.track(e, a)
                        };
                    o(n.hiddenOrBackgrounded);
                    var i = m.subscribeToChanges(function(e) {
                        var t = e.hiddenOrBackgrounded;
                        o(t)
                    });
                    return (function() {
                        return i.remove()
                    })
                } else {
                    var s = l.current;
                    s && t.track(s, a)
                }
        }, n[0] = a, n[1] = m, n[2] = t, n[3] = p) : p = n[3];
        var _;
        n[4] !== a || n[5] !== m || n[6] !== i || n[7] !== s || n[8] !== t ? (_ = [m, i, t, a, s], n[4] = a, n[5] = m, n[6] = i, n[7] = s, n[8] = t, n[9] = _) : _ = n[9], c(p, _);
        var f;
        n[10] !== s || n[11] !== t ? (f = function() {
            var e = l.current;
            e && t && (s === !0 ? t.addOcculudedElement(e) : t.removeOcculudedElement(e))
        }, n[10] = s, n[11] = t, n[12] = f) : f = n[12];
        var g;
        n[13] !== i || n[14] !== s || n[15] !== t ? (g = [i, t, s], n[13] = i, n[14] = s, n[15] = t, n[16] = g) : g = n[16], c(f, g);
        var h;
        n[17] !== t ? (h = function() {
            var e = l.current;
            return (function() {
                e && t && t.untrack(e)
            })
        }, n[17] = t, n[18] = h) : h = n[18];
        var y;
        return n[19] !== i || n[20] !== t ? (y = [i, t], n[19] = i, n[20] = t, n[21] = y) : y = n[21], c(h, y), l
    }
    l.default = m
}), 98)