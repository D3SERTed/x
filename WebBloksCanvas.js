__d("WebBloksCanvas", ["WebBloksCanvasDrawToContext", "WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useLayoutEffect,
        d = u.useRef;

    function m(e) {
        var t = e.node,
            n = e.externalStyle,
            a = o("WebBloksStyle").useStyle(t, n),
            i = a.style,
            l = a.wrapper,
            u = a.wrapperProps,
            m = o("WebBloksTheme").useTheme().getTheme(),
            _ = d(null);
        return c(function() {
            var e = _.current,
                n = e == null ? void 0 : e.getContext("2d");
            if (!(e == null || n == null)) {
                var r = o("WebBloksUtils").toPx(t.get("width")),
                    a = o("WebBloksUtils").toPx(t.get("height"));
                if (!(r == null || a == null)) {
                    e.style.width = r, e.style.height = a;
                    var i = window.devicePixelRatio;
                    e.width = p(r, n.canvas.clientWidth, i), e.height = p(a, n.canvas.clientHeight, i), n.scale(i, i)
                }
            }
        }, [t]), c(function() {
            var e, n = (e = _.current) == null ? void 0 : e.getContext("2d");
            if (n != null) {
                var o = t.getSubNodes("children");
                if (o != null)
                    for (var a of o) n.save(), r("WebBloksCanvasDrawToContext")(a, n, m), n.restore()
            }
        }, [t, m]), l(s.jsx("canvas", babelHelpers.extends({}, u, {
            ref: _,
            style: babelHelpers.extends({}, i)
        })))
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e, t, n) {
        return n === void 0 && (n = 1), t != null && e.includes("%") ? parseFloat(e) / 100 * t * n : parseFloat(e) * n
    }
    l.default = m
}), 98)