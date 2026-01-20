__d("PolarisViewpointReact.react", ["PolarisDOMRect", "PolarisViewpointManager", "cr:5384", "guid", "react", "react-compiler-runtime", "usePolarisBaseViewpoint", "usePolarisViewport", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children"],
        s = ["children"],
        u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useEffect,
        _ = d.useState,
        f = n("cr:5384") == null ? void 0 : n("cr:5384").ViewpointDebugger,
        g = c.createContext(null),
        h = c.createContext(!1);

    function y(t) {
        var n = o("react-compiler-runtime").c(14),
            a, i;
        n[0] !== t ? (a = t.children, i = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i) : (a = n[1], i = n[2]);
        var l;
        n[3] !== i ? (l = function() {
            return new(o("PolarisViewpointManager")).ViewpointManager(i)
        }, n[3] = i, n[4] = l) : l = n[4];
        var s = r("useStable")(l),
            u, d;
        n[5] !== s ? (u = function() {
            return s && s.start(), (function() {
                s && s.stop()
            })
        }, d = [s], n[5] = s, n[6] = u, n[7] = d) : (u = n[6], d = n[7]), p(u, d);
        var m;
        n[8] !== s ? (m = s && f != null && c.jsx(f, {}), n[8] = s, n[9] = m) : m = n[9];
        var _;
        return n[10] !== a || n[11] !== s || n[12] !== m ? (_ = c.jsxs(g.Provider, {
            value: s,
            children: [m, a]
        }), n[10] = a, n[11] = s, n[12] = m, n[13] = _) : _ = n[13], _
    }

    function C(e) {
        var t = m(g);
        return r("usePolarisBaseViewpoint")(e, t)
    }

    function b(e) {
        var t = o("react-compiler-runtime").c(6),
            n, r;
        t[0] !== e ? (n = e.children, r = babelHelpers.objectWithoutPropertiesLoose(e, s), t[0] = e, t[1] = n, t[2] = r) : (n = t[1], r = t[2]);
        var a = C(r),
            i;
        return t[3] !== n || t[4] !== a ? (i = n(a), t[3] = n, t[4] = a, t[5] = i) : i = t[5], i
    }

    function v(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.bottom,
            a = e.height,
            i = e.id,
            l = e.top,
            s = e.viewpointManager,
            u = _(r("guid")),
            c = u[0],
            d = i == null ? c : i,
            m = r("usePolarisViewport")(),
            f, g;
        t[0] !== n || t[1] !== a || t[2] !== d || t[3] !== l || t[4] !== s || t[5] !== m.bottom || t[6] !== m.top || t[7] !== m.width ? (f = function() {
            if (s) {
                var e = l != null ? m.top + l : m.bottom - (n || 0) - a,
                    t = new(r("PolarisDOMRect"))(0, e, m.width, a);
                s.addClippingRect(d, t)
            }
            return (function() {
                s && s.removeClippingRect(d)
            })
        }, g = [n, a, d, l, s, m.bottom, m.top, m.width], t[0] = n, t[1] = a, t[2] = d, t[3] = l, t[4] = s, t[5] = m.bottom, t[6] = m.top, t[7] = m.width, t[8] = f, t[9] = g) : (f = t[8], g = t[9]), p(f, g)
    }

    function S(e) {
        var t = o("react-compiler-runtime").c(3),
            n = m(g),
            r;
        return t[0] !== e || t[1] !== n ? (r = babelHelpers.extends({}, e, {
            viewpointManager: n
        }), t[0] = e, t[1] = n, t[2] = r) : r = t[2], v(r), null
    }
    l.ViewpointContext = g, l.ViewpointOcclusionContext = h, l.ViewpointProvider = y, l.useViewpoint = C, l.Viewpoint = b, l.useViewpointClipRegion = v, l.ViewpointClipRegion = S
}), 98)