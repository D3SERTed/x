__d("IGCoreImage.react", ["CometImageFromIXValue.react", "PolarisIGTheme.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.alt,
            a = e["data-testid"],
            i = e.objectFit,
            l = e.src,
            u = o("PolarisIGTheme.react").useTheme(),
            d;
        if (t[0] !== l || t[1] !== u) {
            var m = u.getTheme();
            d = c(m, l), t[0] = l, t[1] = u, t[2] = d
        } else d = t[2];
        var p = d,
            _;
        return t[3] !== n || t[4] !== i || t[5] !== p || t[6] !== a ? (_ = s.jsx(r("CometImageFromIXValue.react"), {
            alt: n,
            objectFit: i,
            source: p,
            testid: void 0
        }), t[3] = n, t[4] = i, t[5] = p, t[6] = a, t[7] = _) : _ = t[7], _
    }

    function c(e, t) {
        return e === o("PolarisIGTheme.react").IGTheme.Dark && t.dark != null ? t.dark : t.light
    }
    l.default = u
}), 98)