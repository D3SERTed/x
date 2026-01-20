__d("PolarisCookieConsentTile.react", ["IGDSBox.react", "IGDSButton.react", "IGDSTextVariants.react", "PolarisGenericStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.icon,
            a = e.onClick,
            i = e.text,
            l;
        t[0] !== n ? (l = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            height: 56,
            justifyContent: "center",
            marginBottom: 4,
            marginTop: 8,
            position: "relative",
            width: 56,
            children: n
        }), t[0] = n, t[1] = l) : l = t[1];
        var u;
        t[2] !== i ? (u = s.jsx(r("IGDSBox.react"), {
            paddingX: 3,
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                textAlign: "center",
                children: i
            })
        }), t[2] = i, t[3] = u) : u = t[3];
        var c;
        t[4] !== a ? (c = s.jsx(r("IGDSBox.react"), {
            bottom: !0,
            marginBottom: 4,
            paddingX: 4,
            position: "absolute",
            width: "100%",
            children: s.jsx(r("IGDSButton.react"), {
                display: "block",
                fullWidth: !0,
                label: o("PolarisGenericStrings").LEARN_MORE,
                onClick: a,
                variant: "secondary"
            })
        }), t[4] = a, t[5] = c) : c = t[5];
        var d;
        return t[6] !== l || t[7] !== u || t[8] !== c ? (d = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            border: !0,
            height: 200,
            marginTop: 4,
            position: "relative",
            shape: "extraRounded",
            width: 248,
            children: [l, u, c]
        }), t[6] = l, t[7] = u, t[8] = c, t[9] = d) : d = t[9], d
    }
    l.default = u
}), 98)