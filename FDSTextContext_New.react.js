__d("FDSTextContext_New.react", ["FDSTextContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t = e.children,
            n = e.color,
            r = e.type,
            a = n != null ? n : "primary",
            i = u(function() {
                return {
                    color: a,
                    type: r
                }
            }, [a, r]);
        return s.jsx(o("FDSTextContext").FDSTextContext.Provider, {
            value: i,
            children: typeof t == "function" ? t(i) : t
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)