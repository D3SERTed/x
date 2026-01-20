__d("WebBloksDataComposableTextSpan", ["WebBloksComponentContext", "WebBloksDataTextSpanUtils", "WebBloksRichTextContext", "WebBloksRichTextResizeToFit", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useEffect,
        m = u.useMemo;

    function p(e) {
        var t, n = e.node,
            a = e.externalStyle,
            i = n.get("styles"),
            l = o("WebBloksStyle").useStyle(n, a),
            u = l.wrapper,
            p = o("WebBloksComponentContext").useWebBloksContext(),
            _ = p.renderNode,
            f = c(r("WebBloksRichTextContext")),
            g = f.isRootFontSizeEnabled,
            h = f.setIsRootFontSizeEnabled,
            y = o("WebBloksDataTextSpanUtils").useWebBloksBaseTextSpanProps(n, a),
            C = (t = n.getSubNodes("spans")) == null ? void 0 : t.map(function(e) {
                return _(e)
            }),
            b = m(function() {
                var e;
                return (e = i == null ? void 0 : i.some(function(e) {
                    return e.styleId === "bk.style.textspan.ResizeToFitStyle"
                })) != null ? e : !1
            }, [i]);
        return d(function() {
            !g && b && h(!0)
        }, [b, g, h]), u(b ? s.jsx(r("WebBloksRichTextResizeToFit"), {
            node: n,
            children: s.jsx("span", babelHelpers.extends({}, y, {
                children: C
            }))
        }) : s.jsx("span", babelHelpers.extends({}, y, {
            children: C
        })))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)