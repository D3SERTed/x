__d("WebBloksIGFixedPositionBox", ["WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            r = t.getSubNodes("children"),
            a = t.get("bottom"),
            i = t.get("top");
        if (!r) return null;
        var l = null;
        return a != null ? l = {
            bottom: a + "px"
        } : i != null && (l = {
            top: i + "px"
        }), s.jsx("div", {
            className: "xixxii4 xh8yej3 x1swlcf7",
            "data-bloks-name": t.styleId,
            style: l,
            children: n.renderChildren(r)
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)