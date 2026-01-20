__d("FDSTextContext_Old.react", ["CometTextTypography", "FDSTextContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = {
            disabled: "disabledButton",
            highlight: "primaryDeemphasizedButton",
            secondary: "secondaryButton",
            white: "primaryButton"
        };

    function d(e, t) {
        var n;
        return t && (n = c[e]) != null ? n : e
    }

    function m(e) {
        var t = e.children,
            n = e.color,
            a = e.type,
            i = r("CometTextTypography")[a].defaultColor,
            l = i === void 0 ? "primary" : i,
            c = d(n != null ? n : l, a === "button1" || a === "button2"),
            m = u(function() {
                return {
                    color: c,
                    type: a
                }
            }, [c, a]);
        return s.jsx(o("FDSTextContext").FDSTextContext.Provider, {
            value: m,
            children: typeof t == "function" ? t(m) : t
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)