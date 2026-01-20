__d("BaseList.react", ["CometCompositeStructureContext", "CometFocusGroup.react", "focusScopeQueries", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t, n = e["aria-label"],
            a = e["aria-labelledby"],
            i = e.children,
            l = e.keyNavOrientation_DEPRECATED,
            c = e.ref,
            d = e.role,
            m = e.testid,
            p = e.variant,
            _ = e.xstyle,
            f = d != null ? d : "list",
            g = u(function() {
                return {
                    role: f
                }
            }, [f]);
        return l != null ? s.jsx(r("CometFocusGroup.react"), {
            orientation: l,
            role: d,
            tabScopeQuery: o("focusScopeQueries").tabbableScopeQuery,
            children: function(t) {
                var e;
                return s.jsx(o("react-strict-dom").html.div, {
                    "aria-label": n != null ? n : void 0,
                    "aria-labelledby": a,
                    ref: c,
                    role: d != null ? d : void 0,
                    style: [t, _, p == null || (e = p.xstyleConfig) == null ? void 0 : e.root],
                    children: i
                })
            }
        }) : s.jsx(o("react-strict-dom").html.div, {
            "aria-label": n != null ? n : void 0,
            "aria-labelledby": a,
            "data-testid": void 0,
            ref: c,
            role: f,
            style: [_, p == null || (t = p.xstyleConfig) == null ? void 0 : t.root],
            children: s.jsx(r("CometCompositeStructureContext").Provider, {
                value: g,
                children: i
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)