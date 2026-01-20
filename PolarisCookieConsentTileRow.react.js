__d("PolarisCookieConsentTileRow.react", ["IGDSBox.react", "PolarisUA", "react", "react-compiler-runtime", "usePolarisViewport"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.children,
            a = r("usePolarisViewport")(),
            i = a.width,
            l = o("PolarisUA").isMobile() || i <= 600,
            u = l ? "column" : "row",
            c;
        return t[0] !== n || t[1] !== u ? (c = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            direction: u,
            position: "relative",
            children: n
        }), t[0] = n, t[1] = u, t[2] = c) : c = t[2], c
    }
    l.default = u
}), 98)