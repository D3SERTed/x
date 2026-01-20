__d("BaseHeadingContextWrapper.react", ["BaseHeadingContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.children,
            n = u(r("BaseHeadingContext"));
        return s.jsx(r("BaseHeadingContext").Provider, {
            value: n + 1,
            children: t
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)