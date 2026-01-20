__d("WebBloksIGGradientText", ["WebBloksStyle", "WebBloksTextStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.externalStyle,
            n = e.node,
            r = n.getValues(),
            a = o("WebBloksStyle").useStyle(n, t),
            i = a.style,
            l = a.wrapperProps;
        return s.jsx("span", babelHelpers.extends({}, l, {
            style: babelHelpers.extends({}, i, o("WebBloksTextStyle").getTextStyle(r.text_style), o("WebBloksTextStyle").getGradientTextStyle(r.gradient_colors, r.gradient_orientation, o("WebBloksTheme").useTheme().getTheme()), {
                fontSize: o("WebBloksUtils").toPx(r.text_size),
                textAlign: o("WebBloksUtils").toHyphen(r.text_align)
            }),
            children: r.text
        }))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)