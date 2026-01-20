__d("WebBloksSpinner", ["WebBloksIconSpinner", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = e.externalStyle,
            a = o("WebBloksStyle").useStyle(t, n),
            i = a.wrapper,
            l = a.wrapperProps,
            u = a.style;
        return i(s.jsx("div", babelHelpers.extends({}, l, o("WebBloksStyle").getStyleProps(u), {
            children: s.jsx(r("WebBloksIconSpinner"), {
                color: t.get("color")
            })
        })))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)