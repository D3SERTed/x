__d("PolarisResponsiveBlock.react", ["react", "react-compiler-runtime", "resize-observer-polyfill-deprecated", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useEffect,
        m = c.useRef,
        p;

    function _() {
        return p == null && (p = new(r("resize-observer-polyfill-deprecated"))(function(e) {
            e.forEach(function(e) {
                var t = e.contentRect,
                    n = t.height,
                    r = t.width,
                    o = e.target;
                o._onResize && o._onResize(r, n)
            })
        })), p
    }

    function f(t) {
        var n = o("react-compiler-runtime").c(12),
            a, i;
        n[0] !== t ? (i = t.ref, a = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i) : (a = n[1], i = n[2]);
        var l = m(null),
            s = r("useMergeRefs")(i, l),
            c, p;
        n[3] !== a.onResize ? (c = function() {
            var e = _(),
                t = l.current;
            return t && (e.observe(t), t._onResize = a.onResize), (function() {
                t && (e.unobserve(t), delete t._onResize)
            })
        }, p = [l, a.onResize], n[3] = a.onResize, n[4] = c, n[5] = p) : (c = n[4], p = n[5]), d(c, p);
        var f = a["data-testid"],
            g;
        return n[6] !== s || n[7] !== a.children || n[8] !== a.className || n[9] !== a.style || n[10] !== f ? (g = u.jsx("div", {
            className: a.className,
            "data-testid": void 0,
            ref: s,
            style: a.style,
            children: a.children
        }), n[6] = s, n[7] = a.children, n[8] = a.className, n[9] = a.style, n[10] = f, n[11] = g) : g = n[11], g
    }
    l.default = f
}), 98)