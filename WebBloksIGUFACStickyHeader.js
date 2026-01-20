__d("WebBloksIGUFACStickyHeader", ["WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.get("bottom"),
            r = t.get("top"),
            a = t.getSubNodes("children"),
            i = o("WebBloksComponentContext").useWebBloksContext();
        if (!a) return null;
        var l = null;
        return n != null ? l = {
            bottom: n + "px"
        } : r != null && (l = {
            top: r + "px"
        }), s.jsx("div", {
            className: "xixxii4 xh8yej3 x1swlcf7",
            "data-bloks-name": t.styleId,
            "data-testid": void 0,
            style: l,
            children: i.renderChildren(a)
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)