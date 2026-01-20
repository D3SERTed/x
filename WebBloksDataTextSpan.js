__d("WebBloksDataTextSpan", ["WebBloksComponentContext", "WebBloksDataTextSpanUtils", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = e.externalStyle,
            r = t.get("text_provider"),
            a = o("WebBloksStyle").useStyle(t, n),
            i = a.wrapper,
            l = o("WebBloksComponentContext").useWebBloksContext(),
            u = l.renderNode,
            c = r != null ? u(r) : t.get("text"),
            d = o("WebBloksDataTextSpanUtils").useWebBloksBaseTextSpanProps(t, n);
        return i(s.jsx("span", babelHelpers.extends({}, d, {
            children: c
        })))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)