__d("WebBloksImageSpan", ["WebBloksComponentContext", "WebBloksDataTextSpanUtils", "WebBloksStyle", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t = e.externalStyle,
            n = e.node,
            r = n.get("image_align"),
            a = n.get("image_margin"),
            i = n.get("image_width"),
            l = n.get("image_height"),
            c = n.getSubNode("image_component"),
            d = o("WebBloksStyle").useStyle(n, t),
            m = d.wrapper,
            p = o("WebBloksComponentContext").useWebBloksContext(),
            _ = p.renderNode,
            f = o("WebBloksDataTextSpanUtils").useWebBloksBaseTextSpanProps(n, t),
            g = r,
            h = a,
            y = u(function() {
                return babelHelpers.extends({}, f, {
                    style: babelHelpers.extends({}, f.style, {
                        display: "inline-flex",
                        height: "100%",
                        alignItems: g === "bottom" ? "flex-end" : g
                    })
                })
            }, [g, f]),
            C = o("WebBloksUtils").toPx(l),
            b = o("WebBloksUtils").toPx(i);
        return C == null || C === "0px" || b == null || b === "0px" ? null : m(s.jsx("span", babelHelpers.extends({}, y, {
            children: _(c, {
                height: C,
                width: b,
                marginTop: o("WebBloksUtils").toPx(h == null ? void 0 : h.get("top")),
                marginRight: o("WebBloksUtils").toPx(h == null ? void 0 : h.get("end")),
                marginBottom: o("WebBloksUtils").toPx(h == null ? void 0 : h.get("bottom")),
                marginLeft: o("WebBloksUtils").toPx(h == null ? void 0 : h.get("start"))
            })
        })))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)