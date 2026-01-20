__d("WebBloksIGNavbar", ["WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksIGNavbarBase", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.getSubNode("left_button"),
            a = t.getSubNodes("right_buttons"),
            i = t.get("custom_title"),
            l = t.get("hide_divider"),
            u = t.get("title"),
            c = o("WebBloksComponentContext").useWebBloksContext(),
            d = n ? c.renderNode(n) : null,
            m = i ? c.renderNode(i) : u,
            p = a ? c.renderChildren(a) : null,
            _ = !o("WebBloksBooleanUtils").isTrue(l);
        return s.jsx(r("WebBloksIGNavbarBase"), {
            "data-bloks-name": t.styleId,
            hideDivider: _,
            leftButton: d,
            rightButtons: p,
            title: m
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)