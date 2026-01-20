__d("PolarisCookieConsentCollapsible.react", ["fbt", "IGDSBox.react", "IGDSChevronIcon.react", "PolarisIGCoreButton.react", "PolarisIGCoreText", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useState,
        d = s._( /*BTDS*/ "Chevron icon to see cookie consent section");

    function m(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.children,
            a = e.heading,
            i = c(!1),
            l = i[0],
            s = i[1],
            m;
        t[0] !== l ? (m = function() {
            s(!l)
        }, t[0] = l, t[1] = m) : m = t[1];
        var p = m,
            _;
        t[2] !== a ? (_ = u.jsx(r("IGDSBox.react"), {
            alignItems: "start",
            flex: "grow",
            justifyContent: "center",
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").SectionSmall, {
                textAlign: "left",
                children: a
            })
        }), t[2] = a, t[3] = _) : _ = t[3];
        var f = l ? "up" : "down",
            g;
        t[4] !== f ? (g = u.jsx(r("IGDSChevronIcon.react"), {
            alt: d,
            color: "ig-primary-text",
            direction: f,
            size: 24
        }), t[4] = f, t[5] = g) : g = t[5];
        var h;
        t[6] !== _ || t[7] !== g ? (h = u.jsxs(r("IGDSBox.react"), {
            direction: "row",
            display: "flex",
            marginBottom: 0,
            marginTop: 4,
            position: "relative",
            children: [_, g]
        }), t[6] = _, t[7] = g, t[8] = h) : h = t[8];
        var y;
        t[9] !== p || t[10] !== h ? (y = u.jsx(r("PolarisIGCoreButton.react"), {
            borderless: !0,
            fullWidth: !0,
            onClick: p,
            children: h
        }), t[9] = p, t[10] = h, t[11] = y) : y = t[11];
        var C = l && n,
            b;
        return t[12] !== y || t[13] !== C ? (b = u.jsxs(r("IGDSBox.react"), {
            position: "relative",
            children: [y, C]
        }), t[12] = y, t[13] = C, t[14] = b) : b = t[14], b
    }
    l.default = m
}), 226)