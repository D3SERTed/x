__d("WebBloksIGIcon", ["WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.externalStyle,
            n = e.node,
            r = n.get("tint_themed_color"),
            a = n.get("url"),
            i = n.get("height"),
            l = n.get("width"),
            u = o("WebBloksStyle").useStyle(n, t),
            c = u.ref,
            d = u.style,
            m = o("WebBloksTheme").useTheme().getTheme(),
            p = {};
        return r != null && a != null && (p = {
            WebkitMaskImage: "url(" + a + ")",
            WebkitMaskSize: "contain",
            backgroundColor: o("WebBloksUtils").getRGBColorWithTheme(r, m),
            maskImage: "url(" + a + ")",
            maskSize: "contain"
        }), s.jsx("div", babelHelpers.extends({
            "data-bloks-name": n.styleId,
            ref: c
        }, o("WebBloksStyle").getStyleProps(babelHelpers.extends({}, d, p, {
            flexShrink: "0",
            height: o("WebBloksUtils").toPx(i),
            width: o("WebBloksUtils").toPx(l)
        }))))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)