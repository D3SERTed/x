__d("PolarisAutoplayViewpointManager.react", ["PolarisViewpointManager", "PolarisViewpointReact.react", "cr:5385", "react", "react-compiler-runtime", "usePolarisBaseViewpoint", "useStable", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useEffect,
        p = n("cr:5385") == null ? void 0 : n("cr:5385").ViewpointDebugger,
        _ = u.createContext(null),
        f = 50;

    function g(t) {
        var n = o("react-compiler-runtime").c(16),
            a, i;
        n[0] !== t ? (a = t.children, i = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i) : (a = n[1], i = n[2]);
        var l;
        n[3] !== i ? (l = babelHelpers.extends({}, i, {
            intersectionObserverTickRate: f,
            tickRate: f,
            trackingType: "position"
        }), n[3] = i, n[4] = l) : l = n[4];
        var s = l,
            c;
        n[5] !== s ? (c = function() {
            return new(o("PolarisViewpointManager")).ViewpointManager(s)
        }, n[5] = s, n[6] = c) : c = n[6];
        var d = r("useStable")(c),
            g, h;
        n[7] !== d ? (g = function() {
            return d && d.start(), (function() {
                d && d.stop()
            })
        }, h = [d], n[7] = d, n[8] = g, n[9] = h) : (g = n[8], h = n[9]), m(g, h);
        var y;
        n[10] !== d ? (y = d && p != null && u.jsx(p, {}), n[10] = d, n[11] = y) : y = n[11];
        var C;
        return n[12] !== a || n[13] !== d || n[14] !== y ? (C = u.jsxs(_.Provider, {
            value: d,
            children: [y, a]
        }), n[12] = a, n[13] = d, n[14] = y, n[15] = C) : C = n[15], C
    }

    function h(e) {
        r("vulture")("FRUTVuSf6ahSONoN68Xmvicnux0=");
        var t = d(_);
        return r("usePolarisBaseViewpoint")(e, t)
    }

    function y(e) {
        return o("PolarisViewpointReact.react").useViewpointClipRegion(e), null
    }

    function C(e) {
        var t = o("react-compiler-runtime").c(3),
            n = d(_);
        if (n != null) {
            var r;
            return t[0] !== e || t[1] !== n ? (r = u.jsx(y, babelHelpers.extends({}, e, {
                viewpointManager: n
            })), t[0] = e, t[1] = n, t[2] = r) : r = t[2], r
        }
        return null
    }

    function b(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.id,
            r;
        return t[0] !== n ? (r = u.jsx(C, {
            height: window.innerHeight,
            id: n,
            top: 0
        }), t[0] = n, t[1] = r) : r = t[1], r
    }
    l.AutoplayViewpointProvider = g, l.useAutoplayViewpoint = h, l.AutoplayViewpointClipRegion = C, l.FullscreenAutoplayViewpointClipRegion = b
}), 98)