__d("XMDSList.react", ["BaseTheme.react", "CDSListContext", "CometCompositeStructureContext", "XMDSListContainer.react", "XMDSListImpl.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "density", "items", "outlined_TO_BE_REMOVED", "role", "selectedColorScheme", "truncationConfig"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            dark: {
                "card-background": "transparent",
                "list-border-color": "var(--divider)",
                "list-border-width": "1px",
                "shadow-list": "none"
            },
            light: {
                "card-background": "transparent",
                "list-border-color": "var(--divider)",
                "list-border-width": "1px",
                "shadow-list": "none"
            },
            type: "VARIABLES"
        };

    function m(t) {
        var n = t.children,
            o = t.density,
            a = o === void 0 ? "regular" : o,
            i = t.items,
            l = t.outlined_TO_BE_REMOVED,
            s = l === void 0 ? !1 : l,
            d = t.role,
            m = d === void 0 ? "list" : d,
            _ = t.selectedColorScheme,
            f = _ === void 0 ? "neutral" : _,
            g = t.truncationConfig,
            h = babelHelpers.objectWithoutPropertiesLoose(t, e),
            y = c(function() {
                return {
                    role: m
                }
            }, [m]),
            C = c(function() {
                return {
                    density: a,
                    selectedColorScheme: f
                }
            }, [a, f]),
            b = u.jsx(p, {
                outlined: s,
                children: u.jsx(r("XMDSListContainer.react"), babelHelpers.extends({}, h, {
                    role: m,
                    children: u.jsx(r("XMDSListImpl.react"), {
                        items: i,
                        truncationConfig: g,
                        children: n
                    })
                }))
            });
        return u.jsx(r("CDSListContext").Provider, {
            value: C,
            children: m === "list" ? u.jsx(r("CometCompositeStructureContext").Provider, {
                value: y,
                children: b
            }) : b
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        var t = e.children,
            n = e.outlined;
        return n ? u.jsx(r("BaseTheme.react"), {
            config: d,
            children: t
        }) : t
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = m
}), 98)