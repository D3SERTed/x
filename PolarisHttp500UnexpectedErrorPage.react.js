__d("PolarisHttp500UnexpectedErrorPage.react", ["CometErrorBoundary.react", "PolarisHttp500UnexpectedErrorFallback.react", "PolarisHttp500UnexpectedErrorPageComp.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.description,
            a = e.header,
            i = e.onClick,
            l;
        return t[0] !== n || t[1] !== a || t[2] !== i ? (l = s.jsx(r("CometErrorBoundary.react"), {
            fallback: c,
            type: "warn",
            children: s.jsx(r("PolarisHttp500UnexpectedErrorPageComp.react"), {
                description: n,
                header: a,
                onClick: i
            })
        }), t[0] = n, t[1] = a, t[2] = i, t[3] = l) : l = t[3], l
    }

    function c() {
        return s.jsx(r("PolarisHttp500UnexpectedErrorFallback.react"), {})
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = u
}), 98)