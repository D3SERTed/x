__d("BasePopoverReflowSheet.react", ["BaseContextualLayerAnchorRoot.react", "BasePopoverReflowSheetContext", "BasePortal.react", "HiddenSubtreeContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo;

    function m(e) {
        var t = e.children,
            n = c(r("HiddenSubtreeContext")),
            o = n.hidden,
            a = d(function() {
                return {
                    isReflowSheet: !0
                }
            }, []);
        return s.jsx(r("BasePopoverReflowSheetContext").Provider, {
            value: a,
            children: s.jsx(r("BasePortal.react"), {
                hidden: o,
                children: s.jsx(r("BaseContextualLayerAnchorRoot.react"), {
                    children: t
                })
            })
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)