__d("WebBloksIGFullscreenNavbar", ["WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksIGNavbarBase", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            a = n.renderChildren,
            i = n.renderNode,
            l = t.getValues(),
            u = l.hidden,
            c = l.left_button,
            d = l.right_buttons,
            m = l.title;
        if (o("WebBloksBooleanUtils").isTrue(u)) return null;
        var p = c != null ? i(c) : null,
            _ = d != null ? a(d) : null;
        return s.jsx(r("WebBloksIGNavbarBase"), {
            "data-bloks-name": t.styleId,
            leftButton: p,
            rightButtons: _,
            title: m
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)