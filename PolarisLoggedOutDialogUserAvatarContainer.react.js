__d("PolarisLoggedOutDialogUserAvatarContainer.react", ["IGDSBox.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            profilePicContainer: {
                borderTopColor: "x1yhmmig",
                borderInlineEndColor: "xpcrz0c",
                borderBottomColor: "xyb01ml",
                borderInlineStartColor: "x1vpptxl",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "xmn4e3e",
                borderInlineEndWidth: "x1if355w",
                borderBottomWidth: "x2x41l1",
                borderInlineStartWidth: "xct1zlm",
                marginTop: "x1xmf6yo",
                position: "x1n2onr6",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.avatarBorderSize,
            a = e.avatarSize,
            i = e.children,
            l = e["data-testid"],
            c = a + 2 * n,
            d;
        return t[0] !== i || t[1] !== c || t[2] !== l ? (d = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            "data-testid": void 0,
            height: c,
            justifyContent: "center",
            shape: "circle",
            width: c,
            xstyle: u.profilePicContainer,
            children: i
        }), t[0] = i, t[1] = c, t[2] = l, t[3] = d) : d = t[3], d
    }
    l.default = c
}), 98)