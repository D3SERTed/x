__d("FDSDialogHeaderContainer.react", ["BaseDivider.react", "XPlatReactEnvironment", "XPlatReactFocusRegion.react", "focusScopeQueries", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            container: {
                width: "xh8yej3",
                $$css: !0
            },
            containerNative: {
                flexShrink: "x2lah0s",
                $$css: !0
            },
            content: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexShrink: "x2lah0s",
                justifyContent: "x1qughib",
                minHeight: "x879a55",
                position: "x1n2onr6",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.addOnBottom,
            n = e.children,
            a = e.containerXstyle,
            i = e.contentXstyle,
            l = e.id,
            c = e.withDivider,
            d = c === void 0 ? !1 : c;
        return s.jsx(r("XPlatReactFocusRegion.react"), {
            autoFocusQuery: o("focusScopeQueries").tabbableFirstHeaderSecondScopeQuery,
            children: s.jsxs(o("react-strict-dom").html.div, {
                style: [u.container, !o("XPlatReactEnvironment").isWeb() && u.containerNative, a],
                children: [s.jsx(o("react-strict-dom").html.div, {
                    id: l,
                    style: [u.content, i],
                    children: n
                }), d && s.jsx(r("BaseDivider.react"), {}), t]
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)