__d("WebBloksIGBottomsheetContainer", ["IGCoreModal.react", "IGDSBox.react", "WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksIGNavbarBase", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback;

    function c(e) {
        var t = e.children,
            n = e.containerConfig,
            a = o("WebBloksComponentContext").useWebBloksContext(),
            i = a.objectSet,
            l = a.renderNode,
            c = u(function() {
                i.navigationManager.close("pop")
            }, [i]),
            d = n.navbar,
            m = d != null ? l(d) : s.jsx(r("WebBloksIGNavbarBase"), {
                title: null
            }),
            p = o("WebBloksBooleanUtils").isTrue(d == null ? void 0 : d.get("hide_navbar")),
            _ = p ? "100%" : "calc(100% - 44px)";
        return s.jsxs(r("IGCoreModal.react"), {
            fixedHeight: !0,
            fixedWidth: !0,
            onClose: c,
            children: [m, s.jsx(r("IGDSBox.react"), {
                direction: "row",
                display: "flex",
                height: _,
                overflow: "auto",
                children: t
            })]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)