__d("PolarisSuspenseWithErrorBoundary.react", ["CometErrorBoundary.react", "CometPlaceholder.react", "emptyFunction", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.children,
            a = e.errorRenderer,
            i = e.loadingRenderer,
            l = e.name,
            u = e.onError,
            c;
        t[0] !== i ? (c = i != null ? i : s.jsx("div", {}), t[0] = i, t[1] = c) : c = t[1];
        var d = c,
            m = a != null ? a : r("emptyFunction").thatReturnsNull,
            p;
        t[2] !== n || t[3] !== d || t[4] !== l ? (p = s.jsx(r("CometPlaceholder.react"), {
            fallback: d,
            name: l,
            children: n
        }), t[2] = n, t[3] = d, t[4] = l, t[5] = p) : p = t[5];
        var _;
        return t[6] !== u || t[7] !== m || t[8] !== p ? (_ = s.jsx(r("CometErrorBoundary.react"), {
            fallback: m,
            onError: u,
            type: "error",
            children: p
        }), t[6] = u, t[7] = m, t[8] = p, t[9] = _) : _ = t[9], _
    }
    l.default = u
}), 98)