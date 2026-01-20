__d("WebBloksStoryTooltipExtensionHandler", ["PolarisIGCorePressable.react", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.node,
            a = n.getValues(),
            i = o("WebBloksComponentContext").useWebBloksContext();
        if (a.tooltip == null || a.on_tooltip_click == null) return null;
        var l = a.tooltip,
            u = n.getExpression("on_tooltip_click"),
            c = s.jsx("div", {
                style: {
                    position: "absolute"
                },
                children: s.jsx(r("PolarisIGCorePressable.react"), {
                    onPress: function(t) {
                        t.stopPropagation(), u != null && i.executeCatch(n, u, [])
                    },
                    role: "button",
                    children: i.renderNode(l)
                })
            });
        return s.jsxs(s.Fragment, {
            children: [c, t]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]";
    var c = {
            hasLayoutWrapper: function() {
                return !0
            },
            wrap: function(t, n) {
                return s.jsx(u, {
                    node: t,
                    children: n
                })
            }
        },
        d = c;
    l.default = d
}), 98)