__d("WebBloksViewTransformsExtensionWrapper", ["WebBloksStyle", "WebBloksUtils", "react", "useWebBloksViewTransformsExtensionWrapperVisibilityState"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.node,
            a = [],
            i = n.get("alpha"),
            l = n.get("rotation"),
            u = n.get("scale_x"),
            c = n.get("scale_y"),
            d = n.get("translate_x"),
            m = n.get("translate_y"),
            p = r("useWebBloksViewTransformsExtensionWrapperVisibilityState")({
                alpha: i,
                scaleX: u,
                scaleY: c
            });
        d != null && a.push("translateX(" + o("WebBloksUtils").toPx(d) + ")"), m != null && a.push("translateY(" + o("WebBloksUtils").toPx(m) + ")"), l != null && a.push("rotate(" + l + "deg)"), u != null && a.push("scaleX(" + u + ")"), c != null && a.push("scaleY(" + c + ")");
        var _ = a.join(" ");
        return s.jsx("div", babelHelpers.extends({
            "data-bloks-name": "bk.components.ViewTransformsExtension",
            "data-bloks-visibility-state": p
        }, o("WebBloksStyle").getStyleProps({
            height: "100%",
            width: "100%",
            transform: _,
            opacity: i,
            pointerEvents: "inherit"
        }), {
            children: t
        }))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)